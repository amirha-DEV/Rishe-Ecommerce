import { Schema } from "mongoose";

export const localizedSchema = new Schema(
  {
    fa: {
      type: String,
      required: true,
      trim: true,
    },
    en: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false },
);

export const optionalLocalizedSchema = new Schema(
  {
    fa: {
      type: String,
      trim: true,
      default: "",
    },
    en: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { _id: false },
);
