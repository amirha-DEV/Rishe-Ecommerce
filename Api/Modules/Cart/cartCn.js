
import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";

import Cart from "./cartMd.js";
import Product from "../Product/productMd.js";
import ProductVariant from "../ProductVariant/productVariantMd.js";

// Calculate Cart Prices
const updateCartPrices = async (cart) => {
  const variantIds = cart.items.map(
    (item) => item.productVariantId,
  );

  const variants = await ProductVariant.find({
    _id: { $in: variantIds },
  }).select("_id price");

  const variantPriceMap = new Map(
    variants.map((variant) => [
      variant._id.toString(),
      variant.price,
    ]),
  );

  let totalPrice = 0;

  for (const item of cart.items) {
    const price = variantPriceMap.get(
      item.productVariantId.toString(),
    );

    if (!Number.isFinite(price) || price < 0) {
      throw new HandleERROR(
        "قیمت یکی از محصولات معتبر نیست.",
        400,
      );
    }

    if (
      !Number.isInteger(item.cartQuantity) ||
      item.cartQuantity <= 0
    ) {
      throw new HandleERROR(
        "تعداد یکی از محصولات معتبر نیست.",
        400,
      );
    }

    totalPrice += item.cartQuantity * price;
  }

  if (!Number.isFinite(totalPrice)) {
    throw new HandleERROR("محاسبه قیمت سبد خرید نامعتبر است.", 400);
  }

  cart.totalPrice = totalPrice;
  cart.finalPrice = totalPrice;
};

// Populate Cart
const populateCart = async (cart) => {
  await cart.populate([
    {
      path: "items.productId",
      select: "title images ratingCount ratingAvg isPublished",
    },
    {
      path: "items.productVariantId",
      select: "price stock attributes details isMadeToOrder isActive",
      populate: [
        {
          path: "attributes.attributeId",
          select: "name",
        },
        {
          path: "details.attributeId",
          select: "name",
        },
      ],
    },
    {
      path: "items.categoryIds",
      select: "title",
    },
    {
      path: "items.brandId",
      select: "title",
    },
  ]);

  return cart;
};

// Get One
export const getOne = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Cart, req.query, req.role)
    .addManualFilters({ userId: req.userId })
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate({
      path: "items",
      populate: [
        {
          path: "productId",
          select: "title images ratingCount ratingAvg isPublished",
        },
        {
          path: "productVariantId",
          select: "stock price attributes details isMadeToOrder isActive",
          populate: [
            {
              path: "attributes.attributeId",
              select: "name",
            },
            {
              path: "details.attributeId",
              select: "name",
            },
          ],
        },
        {
          path: "categoryIds",
          select: "title",
        },
        {
          path: "brandId",
          select: "title",
        },
      ],
    });

  const result = await features.execute();

  if (!result.data?.length) {
    return res.status(200).json({
      success: true,
      data: null,
    });
  }

  const cart = result.data[0];

  let change = false;
  let newTotalPrice = 0;

  const newItems = cart.items.filter((item) => {
    const variant = item.productVariantId;
    const product = item.productId;

    if (!product?.isPublished || !variant?.isActive) {
      change = true;
      return false;
    }

    if (
      !Number.isInteger(item.cartQuantity) ||
      item.cartQuantity <= 0
    ) {
      change = true;
      return false;
    }

    if (!Number.isFinite(variant.price) || variant.price < 0) {
      throw new HandleERROR(
        "قیمت یکی از محصولات معتبر نیست.",
        400,
      );
    }

    if (!variant.isMadeToOrder) {
      if (variant.stock <= 0) {
        change = true;
        return false;
      }

      if (item.cartQuantity > variant.stock) {
        item.cartQuantity = variant.stock;
        change = true;
      }
    }

    newTotalPrice += item.cartQuantity * variant.price;

    return true;
  });

  if (
    cart.totalPrice !== newTotalPrice ||
    cart.finalPrice !== newTotalPrice
  ) {
    change = true;
  }

  if (change) {
    cart.items = newItems;
    cart.totalPrice = newTotalPrice;
    cart.finalPrice = newTotalPrice;

    await cart.save();
  }

  return res.status(200).json({
    success: true,
    data: cart,
  });
});

// Add Item
export const addItem = catchAsync(async (req, res, next) => {
  const { productId, productVariantId } = req.body;

  if (!productId || !productVariantId) {
    return next(
      new HandleERROR(
        "شناسه محصول و تنوع محصول الزامی است.",
        400,
      ),
    );
  }

  const product = await Product.findById(productId);

  if (!product) {
    return next(
      new HandleERROR("محصول موردنظر پیدا نشد.", 404),
    );
  }

  if (!product.isPublished) {
    return next(
      new HandleERROR(
        "این محصول در حال حاضر قابل خرید نیست.",
        400,
      ),
    );
  }

  const variant = await ProductVariant.findOne({
    _id: productVariantId,
    productId,
    isActive: true,
  });

  if (!variant) {
    return next(
      new HandleERROR("تنوع انتخاب‌شده معتبر نیست.", 400),
    );
  }

  if (!Number.isFinite(variant.price) || variant.price < 0) {
    return next(
      new HandleERROR("قیمت محصول معتبر نیست.", 400),
    );
  }

  if (!variant.isMadeToOrder && variant.stock <= 0) {
    return next(
      new HandleERROR("موجودی این محصول کافی نیست.", 400),
    );
  }

  let cart = await Cart.findOne({
    userId: req.userId,
  });

  if (!cart) {
    cart = await Cart.create({
      userId: req.userId,
      items: [],
      totalPrice: 0,
      finalPrice: 0,
    });
  }

  const existingItem = cart.items.find(
    (item) =>
      item.productVariantId.toString() ===
      variant._id.toString(),
  );

  if (existingItem) {
    if (
      !variant.isMadeToOrder &&
      existingItem.cartQuantity + 1 > variant.stock
    ) {
      return next(
        new HandleERROR(
          "تعداد درخواستی بیشتر از موجودی محصول است.",
          400,
        ),
      );
    }

    existingItem.cartQuantity += 1;
  } else {
    cart.items.push({
      productId: product._id,
      productVariantId: variant._id,
      cartQuantity: 1,
      categoryIds: product.categoryIds || [],
      brandId: product.brandId || null,
    });
  }

  await updateCartPrices(cart);

  await cart.save();

  await populateCart(cart);

  return res.status(200).json({
    success: true,
    message: "محصول با موفقیت به سبد خرید اضافه شد.",
    data: cart,
  });
});

// Remove Item
export const removeItem = catchAsync(async (req, res, next) => {
  const { productVariantId } = req.body;

  if (!productVariantId) {
    return next(
      new HandleERROR("شناسه تنوع محصول الزامی است.", 400),
    );
  }

  const cart = await Cart.findOne({
    userId: req.userId,
  });

  if (!cart) {
    return next(
      new HandleERROR(
        "سبد خریدی برای این کاربر پیدا نشد.",
        404,
      ),
    );
  }

  const itemIndex = cart.items.findIndex(
    (item) =>
      item.productVariantId.toString() ===
      productVariantId.toString(),
  );

  if (itemIndex === -1) {
    return next(
      new HandleERROR(
        "این محصول در سبد خرید شما وجود ندارد.",
        404,
      ),
    );
  }

  cart.items.splice(itemIndex, 1);

  await updateCartPrices(cart);

  await cart.save();

  await populateCart(cart);

  return res.status(200).json({
    success: true,
    message: "محصول با موفقیت از سبد خرید حذف شد.",
    data: cart,
  });
});
