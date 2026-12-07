/**
 * @swagger
 * tags:
 *   name: Order
 *   description: Order management and payment
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     OrderPayment:
 *       type: object
 *       required:
 *         - addressId
 *       properties:
 *         addressId:
 *           type: string
 *           example: "65f123456789abcdef123456"
 *         code:
 *           type: string
 *           nullable: true
 *           example: "RISHE20"
 *
 *     CheckOrderPayment:
 *       type: object
 *       required:
 *         - orderId
 *       properties:
 *         orderId:
 *           type: string
 *           example: "65f123456789abcdef123456"
 *
 *     UpdateOrder:
 *       type: object
 *       properties:
 *         status:
 *           type: string
 *           enum:
 *             - pending
 *             - confirmed
 *             - processing
 *             - shipped
 *             - delivered
 *             - cancelled
 *           example: "shipped"
 *         trackingCode:
 *           type: string
 *           example: "TRK-123456"
 *         cancellationReason:
 *           type: string
 *           example: "درخواست لغو توسط مشتری"
 *
 *     OrderResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: "عملیات با موفقیت انجام شد."
 *         data:
 *           type: object
 *           description: Order information
 *
 *     PaymentResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: "سفارش با موفقیت ایجاد شد."
 *         data:
 *           type: object
 *           properties:
 *             orderId:
 *               type: string
 *             orderNumber:
 *               type: string
 *               example: "ORD-12345678"
 *             finalPrice:
 *               type: number
 *               example: 2500000
 *             bankGateway:
 *               type: string
 *               example: "https://sandbox.zarinpal.com/pg/StartPay/xxxxxxxx"
 */

/**
 * @swagger
 * /api/orders:
 *   get:
 *     summary: Get all orders
 *     description: Admins can view all orders. Normal users can only view their own orders.
 *     tags: [Order]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *           example: "-createdAt"
 *     responses:
 *       200:
 *         description: Orders retrieved successfully
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/orders/{id}:
 *   get:
 *     summary: Get one order
 *     tags: [Order]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Order retrieved successfully
 *       400:
 *         description: Invalid order ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Order not found
 *
 *   patch:
 *     summary: Update order
 *     description: Only admins can update order status, tracking code and cancellation reason.
 *     tags: [Order]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateOrder'
 *     responses:
 *       200:
 *         description: Order updated successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Order not found
 *       403:
 *         description: Access denied
 */

/**
 * @swagger
 * /api/orders/payment:
 *   post:
 *     summary: Create an order and start payment
 *     description: Creates an order from the user's cart and returns the Zarinpal payment gateway URL.
 *     tags: [Order]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/OrderPayment'
 *     responses:
 *       201:
 *         description: Order created and payment gateway initialized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PaymentResponse'
 *       400:
 *         description: Invalid address, empty cart or invalid discount code
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Address not found
 *       502:
 *         description: Payment gateway error
 */

/**
 * @swagger
 * /api/orders/verify-payment:
 *   get:
 *     summary: Zarinpal payment callback
 *     description: This endpoint is called by Zarinpal after the user completes or cancels payment.
 *     tags: [Order]
 *     parameters:
 *       - in: query
 *         name: Authority
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: Status
 *         required: true
 *         schema:
 *           type: string
 *           example: "OK"
 *     responses:
 *       302:
 *         description: Redirects the user to the frontend success or failure page
 */

/**
 * @swagger
 * /api/orders/check-payment:
 *   post:
 *     summary: Check order payment status
 *     description: Checks the payment status of an order using Zarinpal verification.
 *     tags: [Order]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CheckOrderPayment'
 *     responses:
 *       200:
 *         description: Payment status checked successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/OrderResponse'
 *       400:
 *         description: Invalid order ID or missing payment information
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Access denied
 *       404:
 *         description: Order not found
 */
