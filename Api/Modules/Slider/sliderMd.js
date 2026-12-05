import mongoose from "mongoose";

import {
  localizedSchema,
} from "../../Utils/Schemas/localizedSchema.js";
const sliderSchema = new mongoose.Schema(
  {
    title: {
      type: localizedSchema,
      required: [true, "عنوان اسلایدر الزامی است"],
    },

    image: {
      type: String,
      required: [true, "تصویر اسلایدر الزامی است"],
      trim: true,
    },

    href: {
      type: String,
      default: "/",
      trim: true,
    },

    path: {
      type: String,
      required: [true, "مسیر اسلایدر الزامی است"],
      trim: true,
    },

    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

sliderSchema.index({ isPublished: 1 });
sliderSchema.index({ createdAt: 1 });
sliderSchema.index({ path: 1 });

const Slider = mongoose.model("Slider", sliderSchema);

export default Slider;
