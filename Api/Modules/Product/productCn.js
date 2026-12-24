
import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";
import Product from "./productMd.js";
import Attribute from "../Attribute/attributeMd.js";
import ProductVariant from "../ProductVariant/productVariantMd.js";
import { getUsdRate } from "../Currency/currencyService.js";
import "../Category/categoryMd.js";
import "../Brand/brandMd.js";
import "../Seo/seoMd.js";
import fs from "fs";
import { __dirname } from "../../app.js";

// پیام متناسب با زبان درخواست
const getMessage = (req, fa, en) => {
  return req.language === "en" ? en : fa;
};

// تبدیل قیمت تنوع محصول
const formatVariantPrice = (price, language, currency = null) => {
  if (language === "fa") {
    return {
      displayPrice: price / 10,
      currency: "TOMAN",
    };
  }

  if (!currency || !currency.rateToman) {
    throw new HandleERROR("USD exchange rate is not available.", 503);
  }

  return {
    displayPrice: Number(
      (price / (currency.rateToman * 10)).toFixed(2),
    ),
    currency: "USD",
  };
};

// دریافت نرخ ارز در صورت نیاز
const getCurrency = async (req) => {
  if (req.language === "fa") {
    return null;
  }

  const currency = await getUsdRate();

  if (!currency || !currency.rateToman) {
    throw new HandleERROR("USD exchange rate is not available.", 503);
  }

  return currency;
};

// بررسی وجود ویژگی‌های انتخاب‌شده و فعال بودن آن‌ها
const validateActiveAttributes = async (attributeIds) => {
  if (!Array.isArray(attributeIds)) {
    return false;
  }

  const uniqueIds = new Set(attributeIds.map(String));

  if (uniqueIds.size !== attributeIds.length) {
    return false;
  }

  if (attributeIds.length === 0) {
    return true;
  }

  const activeAttributesCount = await Attribute.countDocuments({
    _id: { $in: attributeIds },
    isActive: true,
  });

  return activeAttributesCount === attributeIds.length;
};

// بررسی استفاده شدن ویژگی‌های حذف‌شده در تنوع‌های محصول
const validateUsedAttributes = async (productId, attributeIds) => {
  const [variantAttributeIds, variantDetailIds] = await Promise.all([
    ProductVariant.distinct("attributes.attributeId", { productId }),
    ProductVariant.distinct("details.attributeId", { productId }),
  ]);

  const usedAttributeIds = new Set(
    [...variantAttributeIds, ...variantDetailIds].map(String),
  );

  const nextAttributeIds = new Set(attributeIds.map(String));

  for (const attributeId of usedAttributeIds) {
    if (!nextAttributeIds.has(attributeId)) {
      return false;
    }
  }

  return true;
};

// اضافه کردن تنوع‌ها و قیمت تبدیل‌شده به محصولات
const attachVariants = async (products, req) => {
  if (!products.length) {
    return products;
  }

  const productIds = products.map((product) => product._id);

  const filter = {
    productId: { $in: productIds },
  };

  if (req.role !== "admin" && req.role !== "superAdmin") {
    filter.isActive = true;
  }

  const [variants, currency] = await Promise.all([
    ProductVariant.find(filter).sort({ createdAt: -1 }),
    getCurrency(req),
  ]);

  const variantsMap = new Map();

  for (const variant of variants) {
    const productId = String(variant.productId);

    if (!variantsMap.has(productId)) {
      variantsMap.set(productId, []);
    }

    variantsMap.get(productId).push({
      ...variant.toObject(),
      ...formatVariantPrice(variant.price, req.language, currency),
    });
  }

  return products.map((product) => {
    const productObject = product.toObject
      ? product.toObject()
      : product;

    return {
      ...productObject,
      variants: variantsMap.get(String(product._id)) || [],
    };
  });
};

// دریافت همه محصولات
export const getAll = catchAsync(async (req, res, next) => {
  const condition =
    req.role === "admin" || req.role === "superAdmin"
      ? {}
      : { isPublished: true };

  const features = new ApiFeatures(Product, req.query, req.role)
    .addManualFilters(condition)
    .filter()
    .search(["title.fa", "title.en", "description.fa", "description.en"])
    .sort()
    .limitFields()
    .paginate()
    .populate([
      { path: "categoryIds", select: "name slug" },
      { path: "brandId", select: "name slug logo" },
      { path: "seoId" },
    ]);

  const result = await features.execute();

  result.data = await attachVariants(result.data, req);

  return res.status(200).json(result);
});

// دریافت یک محصول
export const getOne = catchAsync(async (req, res, next) => {
  const condition = {
    _id: req.params.id,
    ...(req.role === "admin" || req.role === "superAdmin"
      ? {}
      : { isPublished: true }),
  };

  const product = await Product.findOne(condition).populate([
    { path: "categoryIds" },
    { path: "brandId" },
    { path: "seoId" },
  ]);

  if (!product) {
    return next(
      new HandleERROR(
        getMessage(req, "محصول پیدا نشد", "Product not found"),
        404,
      ),
    );
  }

  const [formattedProduct] = await attachVariants([product], req);

  return res.status(200).json({
    success: true,
    data: formattedProduct,
  });
});

// ایجاد محصول
export const create = catchAsync(async (req, res, next) => {
  const {
    ratingCount,
    ratingAvg,
    boughtCount,
    createdAt,
    updatedAt,
    ...productData
  } = req.body;

  const isPublished = productData.isPublished ?? false;
  delete productData.isPublished;

  if (typeof isPublished !== "boolean") {
    return next(
      new HandleERROR(
        getMessage(
          req,
          "وضعیت انتشار باید مقدار بولی (صحیح یا غلط) باشد",
          "isPublished must be a boolean",
        ),
        400,
      ),
    );
  }

  const attributeIds = productData.attributeIds ?? [];

  const areAttributesValid =
    await validateActiveAttributes(attributeIds);

  if (!areAttributesValid) {
    return next(
      new HandleERROR(
        getMessage(
          req,
          "ویژگی‌های انتخاب‌شده نامعتبر هستند یا غیرفعال شده‌اند.",
          "One or more selected attributes are invalid or inactive.",
        ),
        400,
      ),
    );
  }

  const product = await Product.create({
    ...productData,
    attributeIds,
    isPublished,
  });

  return res.status(201).json({
    success: true,
    message: getMessage(
      req,
      "محصول با موفقیت ایجاد شد",
      "Product created successfully",
    ),
    data: product,
  });
});

// ویرایش محصول
export const update = catchAsync(async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return next(
      new HandleERROR(
        getMessage(req, "محصول پیدا نشد", "Product not found"),
        404,
      ),
    );
  }

  if (
    req.body.images !== undefined &&
    (!Array.isArray(req.body.images) ||
      req.body.images.some((img) => typeof img !== "string"))
  ) {
    return next(
      new HandleERROR(
        getMessage(
          req,
          "تصاویر باید آرایه‌ای از رشته‌ها باشند",
          "Images must be an array of strings",
        ),
        400,
      ),
    );
  }

  if (
    req.body.videos !== undefined &&
    (!Array.isArray(req.body.videos) ||
      req.body.videos.some((video) => typeof video !== "string"))
  ) {
    return next(
      new HandleERROR(
        getMessage(
          req,
          "ویدیوها باید آرایه‌ای از رشته‌ها باشند",
          "Videos must be an array of strings",
        ),
        400,
      ),
    );
  }

  const {
    ratingCount,
    ratingAvg,
    boughtCount,
    _id,
    createdAt,
    updatedAt,
    __v,
    ...productData
  } = req.body;

  if (Object.hasOwn(productData, "attributeIds")) {
    const areAttributesValid =
      await validateActiveAttributes(productData.attributeIds);

    if (!areAttributesValid) {
      return next(
        new HandleERROR(
          getMessage(
            req,
            "ویژگی‌های انتخاب‌شده نامعتبر هستند یا غیرفعال شده‌اند.",
            "One or more selected attributes are invalid or inactive.",
          ),
          400,
        ),
      );
    }

    const areUsedAttributesValid = await validateUsedAttributes(
      product._id,
      productData.attributeIds,
    );

    if (!areUsedAttributesValid) {
      return next(
        new HandleERROR(
          getMessage(
            req,
            "امکان حذف ویژگی‌هایی که در تنوع‌های محصول استفاده شده‌اند وجود ندارد.",
            "Attributes used by product variants cannot be removed.",
          ),
          400,
        ),
      );
    }
  }

  const newProduct = await Product.findByIdAndUpdate(
    req.params.id,
    productData,
    {
      new: true,
      runValidators: true,
    },
  );

  if (!newProduct) {
    return next(
      new HandleERROR(
        getMessage(req, "محصول پیدا نشد", "Product not found"),
        404,
      ),
    );
  }

  if (req.body.images !== undefined) {
    for (const img of product.images) {
      const remove = !req.body.images.includes(img);

      if (remove && fs.existsSync(`${__dirname}/public/${img}`)) {
        fs.unlinkSync(`${__dirname}/public/${img}`);
      }
    }
  }

  if (req.body.videos !== undefined) {
    for (const video of product.videos) {
      const remove = !req.body.videos.includes(video);

      if (remove && fs.existsSync(`${__dirname}/public/${video}`)) {
        fs.unlinkSync(`${__dirname}/public/${video}`);
      }
    }
  }

  return res.status(200).json({
    success: true,
    message: getMessage(
      req,
      "محصول با موفقیت ویرایش شد",
      "Product Updated Successfully",
    ),
    data: newProduct,
  });
});

// حذف محصول
export const remove = catchAsync(async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return next(
      new HandleERROR(
        getMessage(req, "محصول پیدا نشد", "Product not found"),
        404,
      ),
    );
  }

  if (product.boughtCount > 0) {
    return next(
      new HandleERROR(
        getMessage(
          req,
          "این محصول سابقه فروش دارد و امکان حذف آن وجود ندارد",
          "This product has sales history and cannot be deleted",
        ),
        400,
      ),
    );
  }

  for (const img of product.images) {
    if (fs.existsSync(`${__dirname}/public/${img}`)) {
      fs.unlinkSync(`${__dirname}/public/${img}`);
    }
  }

  for (const video of product.videos) {
    if (fs.existsSync(`${__dirname}/public/${video}`)) {
      fs.unlinkSync(`${__dirname}/public/${video}`);
    }
  }

  await Product.findByIdAndDelete(product._id);

  return res.status(200).json({
    success: true,
    message: getMessage(
      req,
      "محصول با موفقیت حذف شد",
      "Product deleted successfully",
    ),
  });
});
