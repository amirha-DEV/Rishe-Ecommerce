/**
 * @swagger
 * tags:
 *   name: Payments
 *   description: Payment management endpoints
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Payment:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "675a12bc34de56f789012345"
 *         orderId:
 *           type: string
 *           example: "675a12bc34de56f789012346"
 *         userId:
 *           type: string
 *           example: "675a12bc34de56f789012347"
 *         amount:
 *           type: number
 *           example: 250000
 *         gateway:
 *           type: string
 *           enum: [zarinpal]
 *           example: zarinpal
 *         authority:
 *           type: string
 *           nullable: true
 *           example: "A00000000000000000000000000000000000"
 *         refId:
 *           type: string
 *           example: "123456789"
 *         status:
 *           type: string
 *           enum: [pending, paid, failed, refunded, cancelled]
 *           example: paid
 *         paidAt:
 *           type: string
 *           format: date-time
 *           nullable: true
 *         errorMessage:
 *           type: string
 *           example: ""
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/payments:
 *   get:
 *     summary: Get all payments
 *     description: Admins can view all payments. Regular users can only view their own payments.
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Number of payments per page
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *         description: Sorting fields
 *     responses:
 *       200:
 *         description: Payments retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /api/payments/{id}:
 *   get:
 *     summary: Get one payment
 *     description: Admins can view any payment. Regular users can only view their own payments.
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           pattern: '^[0-9a-fA-F]{24}$'
 *         description: Payment ID
 *     responses:
 *       200:
 *         description: Payment retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Payment'
 *       400:
 *         description: Invalid payment ID
 *       404:
 *         description: Payment not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /api/payments/order/{orderId}:
 *   get:
 *     summary: Get payments by order
 *     description: Returns payment attempts associated with an order. Regular users can only view payments belonging to their own orders.
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *           pattern: '^[0-9a-fA-F]{24}$'
 *         description: Order ID
 *     responses:
 *       200:
 *         description: Order payments retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       400:
 *         description: Invalid order ID
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
