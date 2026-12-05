import mongoose from "mongoose";

import {
  localizedSchema,
  optionalLocalizedSchema,
} from "../../Utils/Schemas/localizedSchema.js";

const addressSchema = new mongoose.Schema(
  {
    title: {
      type: localizedSchema,
      required: [true, "عنوان آدرس الزامی است"],
    },

    description: {
      type: optionalLocalizedSchema,
      default: undefined,
    },

    city: {
      type: String,
      trim: true,
      required: [true, "شهر الزامی است"],
      minlength: [2, "نام شهر باید حداقل ۲ کاراکتر باشد"],
      maxlength: [100, "نام شهر نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد"],
    },

    province: {
      type: String,
      trim: true,
      required: [true, "استان الزامی است"],
      minlength: [2, "نام استان باید حداقل ۲ کاراکتر باشد"],
      maxlength: [100, "نام استان نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد"],
    },

    postalCode: {
      type: String,
      trim: true,
      match: [/^(?!([0-9])\1{9})[0-9]{10}$/, "کد پستی باید ۱۰ رقم معتبر باشد"],
      required: [true, "کد پستی الزامی است"],
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "شناسه کاربر الزامی است"],
    },

    receiverFullName: {
      type: String,
      trim: true,
      required: [true, "نام و نام خانوادگی گیرنده الزامی است"],
      minlength: [3, "نام گیرنده باید حداقل ۳ کاراکتر باشد"],
      maxlength: [100, "نام گیرنده نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد"],
    },

    receiverPhoneNumber: {
      type: String,
      trim: true,
      match: [/^09\d{9}$/, "شماره موبایل گیرنده معتبر نیست"],
      required: [true, "شماره موبایل گیرنده الزامی است"],
    },

    isDefault: {
      type: Boolean,
      default: false,
    },

    lat: {
      type: Number,
      required: [true, "عرض جغرافیایی الزامی است"],
      min: [-90, "عرض جغرافیایی نمی‌تواند کمتر از ۹۰- باشد"],
      max: [90, "عرض جغرافیایی نمی‌تواند بیشتر از ۹۰ باشد"],
    },

    lng: {
      type: Number,
      required: [true, "طول جغرافیایی الزامی است"],
      min: [-180, "طول جغرافیایی نمی‌تواند کمتر از ۱۸۰- باشد"],
      max: [180, "طول جغرافیایی نمی‌تواند بیشتر از ۱۸۰ باشد"],
    },
  },
  { timestamps: true },
);

addressSchema.index({ userId: 1 });

const Address = mongoose.model("Address", addressSchema);

export default Address;
