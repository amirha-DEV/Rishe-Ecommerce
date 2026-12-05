import mongoose from "mongoose";

import {
  localizedSchema,
  optionalLocalizedSchema,
} from "../../Utils/Schemas/localizedSchema.js";

const blogCategorySchema = new mongoose.Schema(
  {
    name: {
      type: localizedSchema,
      required: [true, "نام دسته‌بندی الزامی است."],
    },
    slug: {
      fa: {
        type: String,
        required: [true, "اسلاگ فارسی الزامی است."],
        trim: true,
        lowercase: true,
        minlength: [3, "اسلاگ فارسی باید حداقل ۳ کاراکتر باشد."],
        maxlength: [180, "اسلاگ فارسی نمی‌تواند بیشتر از ۱۸۰ کاراکتر باشد."],
      },
      en: {
        type: String,
        required: [true, "English slug is required."],
        trim: true,
        lowercase: true,
        minlength: [3, "English slug must be at least 3 characters."],
        maxlength: [180, "English slug cannot exceed 180 characters."],
      },
    },
    description: {
      type: optionalLocalizedSchema,
      default: () => ({}),
    },
    image: {
      type: String,
      trim: true,
      default: "",
      maxlength: [1000, "آدرس تصویر نمی‌تواند بیشتر از ۱۰۰۰ کاراکتر باشد."],
    },
    parentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "BlogCategory",
      default: null,
      index: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
      min: [0, "ترتیب نمایش نمی‌تواند منفی باشد."],
      validate: {
        validator: Number.isInteger,
        message: "ترتیب نمایش باید عدد صحیح باشد.",
      },
    },
  },
  {
    timestamps: true,
  }
);

blogCategorySchema.index(
  { "slug.fa": 1 },
  { unique: true }
);
blogCategorySchema.index(
  { "slug.en": 1 },
  { unique: true }
);
blogCategorySchema.index({
  isActive: 1,
  displayOrder: 1,
});

const BlogCategory = mongoose.model("BlogCategory", blogCategorySchema);
export default BlogCategory;
