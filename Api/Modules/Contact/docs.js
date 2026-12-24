/**
 * @swagger
 * tags:
 *   name: Contact
 *   description: Contact form and message management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Contact:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 65f123456789abcdef123456
 *         fullName:
 *           type: object
 *           required:
 *             - fa
 *             - en
 *           properties:
 *             fa:
 *               type: string
 *               example: علی رضایی
 *             en:
 *               type: string
 *               example: Ali Rezaei
 *         email:
 *           type: string
 *           example: ali@example.com
 *         phone:
 *           type: string
 *           example: "09123456789"
 *         subject:
 *           type: string
 *           example: Product inquiry
 *         message:
 *           type: string
 *           example: I need more information about a product.
 *         userId:
 *           type: string
 *           nullable: true
 *         status:
 *           type: string
 *           enum: [pending, answered, closed]
 *           example: pending
 *         reply:
 *           type: string
 *           example: Thank you for contacting us.
 *         repliedBy:
 *           type: string
 *           nullable: true
 *         repliedAt:
 *           type: string
 *           format: date-time
 *           nullable: true
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *
 *     CreateContact:
 *       type: object
 *       required:
 *         - fullName
 *         - email
 *         - subject
 *         - message
 *       properties:
 *         fullName:
 *           type: object
 *           required:
 *             - fa
 *             - en
 *           properties:
 *             fa:
 *               type: string
 *               example: علی رضایی
 *             en:
 *               type: string
 *               example: Ali Rezaei
 *         email:
 *           type: string
 *           example: ali@example.com
 *         phone:
 *           type: string
 *           example: "09123456789"
 *         subject:
 *           type: string
 *           example: Product inquiry
 *         message:
 *           type: string
 *           example: I need more information about a product.
 *
 *     ContactReply:
 *       type: object
 *       required:
 *         - reply
 *       properties:
 *         reply:
 *           type: string
 *           example: Thank you for contacting us.
 *
 *     ContactStatus:
 *       type: object
 *       required:
 *         - status
 *       properties:
 *         status:
 *           type: string
 *           enum: [pending, answered, closed]
 *           example: answered
 */

/**
 * @swagger
 * /api/contact:
 *   post:
 *     summary: Submit a contact message
 *     tags: [Contact]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateContact'
 *     responses:
 *       201:
 *         description: Contact message submitted successfully
 *       400:
 *         description: Validation error
 */

/**
 * @swagger
 * /api/contact:
 *   get:
 *     summary: Get all contact messages
 *     tags: [Contact]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, answered, closed]
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *           example: -createdAt
 *     responses:
 *       200:
 *         description: Contact messages retrieved successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */

/**
 * @swagger
 * /api/contact/{id}:
 *   get:
 *     summary: Get one contact message
 *     tags: [Contact]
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
 *         description: Contact retrieved successfully
 *       404:
 *         description: Contact not found
 *
 *   delete:
 *     summary: Delete a contact message
 *     tags: [Contact]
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
 *         description: Contact deleted successfully
 *       404:
 *         description: Contact not found
 */

/**
 * @swagger
 * /api/contact/{id}/reply:
 *   patch:
 *     summary: Reply to a contact message
 *     tags: [Contact]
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
 *             $ref: '#/components/schemas/ContactReply'
 *     responses:
 *       200:
 *         description: Reply submitted successfully
 *       400:
 *         description: Cannot reply to a closed contact
 *       404:
 *         description: Contact not found
 */

/**
 * @swagger
 * /api/contact/{id}/status:
 *   patch:
 *     summary: Update contact status
 *     tags: [Contact]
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
 *             $ref: '#/components/schemas/ContactStatus'
 *     responses:
 *       200:
 *         description: Contact status updated successfully
 *       404:
 *         description: Contact not found
 */
