/**
 * @swagger
 * tags:
 *   name: Message
 *   description: Support message management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     MessageAttachment:
 *       type: object
 *       required:
 *         - url
 *         - fileName
 *         - fileType
 *         - fileSize
 *       properties:
 *         url:
 *           type: string
 *           example: "173456-image.webp"
 *         fileName:
 *           type: string
 *           example: "image.png"
 *         fileType:
 *           type: string
 *           example: "image/webp"
 *         fileSize:
 *           type: number
 *           example: 24500
 *
 *     Message:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "675a12345678901234567890"
 *         conversationId:
 *           type: string
 *           example: "675a12345678901234567891"
 *         senderId:
 *           type: object
 *           properties:
 *             _id:
 *               type: string
 *             fullName:
 *               type: string
 *             phone:
 *               type: string
 *         senderRole:
 *           type: string
 *           enum: [user, admin, superAdmin]
 *         content:
 *           type: string
 *           example: "Hello, I need help with my order."
 *         attachments:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/MessageAttachment'
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *
 *     CreateMessage:
 *       type: object
 *       properties:
 *         content:
 *           type: string
 *           example: "Hello, I need help with my order."
 *         attachments:
 *           type: array
 *           maxItems: 10
 *           items:
 *             $ref: '#/components/schemas/MessageAttachment'
 *       anyOf:
 *         - required: [content]
 *           properties:
 *             content:
 *               type: string
 *               minLength: 1
 *         - required: [attachments]
 *           properties:
 *             attachments:
 *               type: array
 *               minItems: 1
 *
 *     MessageResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         data:
 *           $ref: '#/components/schemas/Message'
 *         message:
 *           type: string
 *           example: "پیام با موفقیت ارسال شد"
 */

/**
 * @swagger
 * /api/conversation/{conversationId}/messages:
 *   get:
 *     summary: Get all messages of a conversation
 *     tags: [Message]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: conversationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Conversation ID
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *           example: "-createdAt"
 *     responses:
 *       200:
 *         description: Messages retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Message'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Access denied
 *       404:
 *         description: Conversation not found
 *
 *   post:
 *     summary: Send a message to a conversation
 *     tags: [Message]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: conversationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Conversation ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateMessage'
 *     responses:
 *       201:
 *         description: Message sent successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MessageResponse'
 *       400:
 *         description: Invalid data or conversation is not open
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Access denied
 *       404:
 *         description: Conversation or attachment not found
 */
