import mongoose from "mongoose";
import { localizedSchema } from "../../Utils/Schemas/localizedSchema.js";

const faqSchema = new mongoose.Schema(
  {
    question: {
      type: localizedSchema,
      required: [true, "Question is required"],
    },
    answer: {
      type: localizedSchema,
      required: [true, "Answer is required"],
    },
    category: {
      type: localizedSchema,
      required: [true, "Category is required"],
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

faqSchema.index({ isPublished: 1, order: 1 });
faqSchema.index({ "category.fa": 1 });
faqSchema.index({ "category.en": 1 });

const FAQ = mongoose.model("FAQ", faqSchema);

export default FAQ;
