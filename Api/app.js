import express from "express";
import { catchError } from "vanta-api";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import morgan from "morgan";
import { exportValidation } from "./Middleware/exportValidation.js";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./Utils/Swagger.js";

import userRouter from "./Modules/User/user.js";
import authRouter from "./Modules/Auth/auth.js";
import productRouter from "./Modules/Product/product.js";
import brandRouter from "./Modules/Brand/brand.js";
import categoryRouter from "./Modules/Category/category.js";
import commentRouter from "./Modules/Comment/comment.js";
import discountRouter from "./Modules/Discount/discount.js";
import searchRouter from "./Modules/Search/search.js";
import addressRouter from "./Modules/Address/address.js";
import isLogin from "./Middleware/isLogin.js";
import sliderRouter from "./Modules/Slider/slider.js";
import attributeRouter from "./Modules/Attribute/attribute.js";
import productVariantRouter from "./Modules/ProductVariant/productVariant.js";
import blogCategoryRouter from "./Modules/BlogCategory/blogCategory.js";
import blogRouter from "./Modules/Blog/blog.js";
import blogCommentRouter from "./Modules/BlogComment/blogComment.js";
import cartRouter from "./Modules/Cart/cart.js";
import orderRouter from "./Modules/Order/order.js";
import paymentRouter from "./Modules/Paymant/payment.js";
import shippingRouter from "./Modules/Shipping/shipping.js";
import conversationRouter from "./Modules/Conversation/conversation.js";
import notificationRouter from "./Modules/Notification/notification.js";
import contactRouter from "./Modules/Contact/contact.js";
import faqRouter from "./Modules/Faq/faq.js";
import returnRefundRouter from "./Modules/ReturnRefund/returnRefund.js";
import currencyRouter from "./Modules/Currency/currency.js";
import language from "./Middleware/language.js";

const __filename = fileURLToPath(import.meta.url);
export const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use(language);

app.use("/uploads", express.static(`${__dirname}/public`));

app.use(exportValidation);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/api/products", productRouter);
app.use("/api/brands", brandRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/comments", commentRouter);
app.use("/api/discounts", discountRouter);
app.use("/api/search", searchRouter);
app.use("/api/addresses", isLogin, addressRouter);
app.use("/api/sliders", sliderRouter);
app.use("/api/attributes", attributeRouter);
app.use("/api/product-variants", productVariantRouter);
app.use("/api/blog-categories", blogCategoryRouter);
app.use("/api/blogs", blogRouter);
app.use("/api/blog-comments", blogCommentRouter);
app.use("/api/cart", isLogin, cartRouter);
app.use("/api/orders", orderRouter);
app.use("/api/payments", paymentRouter);
app.use("/api/shippings", shippingRouter);
app.use("/api/conversation", conversationRouter);
app.use("/api/notifications", isLogin, notificationRouter);
app.use("/api/contact", contactRouter);
app.use("/api/faq", faqRouter);
app.use("/api/return-refund", returnRefundRouter);

app.use("/api/currency", currencyRouter);

app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

app.use(catchError);

export default app;
