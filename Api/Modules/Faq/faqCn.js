
import { catchAsync, HandleERROR } from "vanta-api";
import FAQ from "./faqMd.js";

// Get All Published FAQs
export const getAll = catchAsync(async (req, res, next) => {
  const { category } = req.query;

  const filter = {
    isPublished: true,
  };

  if (category) {
    filter.$or = [
      { "category.fa": category },
      { "category.en": category },
    ];
  }

  const faqs = await FAQ.find(filter).sort({
    order: 1,
    createdAt: -1,
  });

  return res.status(200).json({
    success: true,
    results: faqs.length,
    data: faqs,
  });
});

// Get One
export const getOne = catchAsync(async (req, res, next) => {
  const faq = await FAQ.findOne({
    _id: req.params.id,
    isPublished: true,
  });

  if (!faq) {
    return next(new HandleERROR("FAQ not found", 404));
  }

  return res.status(200).json({
    success: true,
    data: faq,
  });
});

// Get All FAQs For Admin
export const getAllAdmin = catchAsync(async (req, res, next) => {
  const { isPublished, category } = req.query;

  const filter = {};

  if (isPublished !== undefined) {
    filter.isPublished = isPublished === "true";
  }

  if (category) {
    filter.$or = [
      { "category.fa": category },
      { "category.en": category },
    ];
  }

  const faqs = await FAQ.find(filter).sort({
    order: 1,
    createdAt: -1,
  });

  return res.status(200).json({
    success: true,
    results: faqs.length,
    data: faqs,
  });
});

// Create
export const create = catchAsync(async (req, res, next) => {
  const { question, answer, isPublished, order, category } = req.body;

  const faq = await FAQ.create({
    question,
    answer,
    category,
    order,
    isPublished,
  });

  return res.status(201).json({
    success: true,
    message: "FAQ created successfully",
    data: faq,
  });
});

// Update
export const update = catchAsync(async (req, res, next) => {
  const faq = await FAQ.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!faq) {
    return next(new HandleERROR("FAQ not found", 404));
  }

  return res.status(200).json({
    success: true,
    message: "FAQ updated successfully",
    data: faq,
  });
});

// Delete
export const remove = catchAsync(async (req, res, next) => {
  const faq = await FAQ.findByIdAndDelete(req.params.id);

  if (!faq) {
    return next(new HandleERROR("FAQ not found", 404));
  }

  return res.status(200).json({
    success: true,
    message: "FAQ deleted successfully",
  });
});
