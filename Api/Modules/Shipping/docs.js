/**
 * @swagger
 * tags:
 *   - name: Shipping Methods
 *     description: Manage shipping methods
 *   - name: Shippings
 *     description: Manage order shippings
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     ShippingMethod:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "675a12345678901234567890"
 *         title:
 *           type: string
 *           example: "ارسال با پست"
 *         description:
 *           type: string
 *           example: "ارسال از طریق پست پیشتاز"
 *         cost:
 *           type: number
 *           example: 50000
 *         estimatedDays:
 *           type: number
 *           example: 3
 *         isActive:
 *           type: boolean
 *           example: true
 *
 *     Shipping:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "675a12345678901234567890"
 *         orderId:
 *           type: string
 *           example: "675a12345678901234567891"
 *         shippingMethodId:
 *           type: string
 *           example: "675a12345678901234567892"
 *         trackingCode:
 *           type: string
 *           example: "123456789"
 *         status:
 *           type: string
 *           enum: [pending, processing, shipped, delivered, returned]
 *           example: "pending"
 *         shippedAt:
 *           type: string
 *           format: date-time
 *           nullable: true
 *         deliveredAt:
 *           type: string
 *           format: date-time
 *           nullable: true
 *
 *     CreateShippingMethod:
 *       type: object
 *       required:
 *         - title
 *         - cost
 *         - estimatedDays
 *       properties:
 *         title:
 *           type: string
 *           example: "ارسال با پست"
 *         description:
 *           type: string
 *           example: "ارسال با پست پیشتاز"
 *         cost:
 *           type: number
 *           example: 50000
 *         estimatedDays:
 *           type: number
 *           example: 3
 *         isActive:
 *           type: boolean
 *           example: true
 *
 *     CreateShipping:
 *       type: object
 *       required:
 *         - orderId
 *         - shippingMethodId
 *       properties:
 *         orderId:
 *           type: string
 *           example: "675a12345678901234567891"
 *         shippingMethodId:
 *           type: string
 *           example: "675a12345678901234567892"
 *
 *     UpdateShipping:
 *       type: object
 *       properties:
 *         status:
 *           type: string
 *           enum: [pending, processing, shipped, delivered, returned]
 *         trackingCode:
 *           type: string
 *           example: "123456789"
 *         shippedAt:
 *           type: string
 *           format: date-time
 *           nullable: true
 *         deliveredAt:
 *           type: string
 *           format: date-time
 *           nullable: true
 */

/**
 * @swagger
 * /api/shippings/methods:
 *   get:
 *     summary: Get all shipping methods
 *     tags: [Shipping Methods]
 *     responses:
 *       200:
 *         description: Shipping methods retrieved successfully
 *
 *   post:
 *     summary: Create a shipping method
 *     tags: [Shipping Methods]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateShippingMethod'
 *     responses:
 *       201:
 *         description: Shipping method created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */

/**
 * @swagger
 * /api/shippings/methods/{id}:
 *   get:
 *     summary: Get one shipping method
 *     tags: [Shipping Methods]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Shipping method retrieved successfully
 *       404:
 *         description: Shipping method not found
 *
 *   patch:
 *     summary: Update a shipping method
 *     tags: [Shipping Methods]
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
 *             $ref: '#/components/schemas/CreateShippingMethod'
 *     responses:
 *       200:
 *         description: Shipping method updated successfully
 *       404:
 *         description: Shipping method not found
 *
 *   delete:
 *     summary: Delete a shipping method
 *     tags: [Shipping Methods]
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
 *         description: Shipping method deleted successfully
 *       400:
 *         description: Shipping method is already used
 *       404:
 *         description: Shipping method not found
 */

/**
 * @swagger
 * /api/shippings:
 *   get:
 *     summary: Get all shippings
 *     tags: [Shippings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Shippings retrieved successfully
 *       401:
 *         description: Unauthorized
 *
 *   post:
 *     summary: Create a shipping for an order
 *     tags: [Shippings]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateShipping'
 *     responses:
 *       201:
 *         description: Shipping created successfully
 *       400:
 *         description: Order is not paid or shipping already exists
 *       404:
 *         description: Order or shipping method not found
 */

/**
 * @swagger
 * /api/shippings/{id}:
 *   get:
 *     summary: Get one shipping
 *     tags: [Shippings]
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
 *         description: Shipping retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Shipping not found
 *
 *   patch:
 *     summary: Update a shipping
 *     tags: [Shippings]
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
 *             $ref: '#/components/schemas/UpdateShipping'
 *     responses:
 *       200:
 *         description: Shipping updated successfully
 *       404:
 *         description: Shipping not found
 */
