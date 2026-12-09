/**
 * @swagger
 * tags:
 *   name: Conversation
 *   description: Customer support conversation management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Conversation:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: "671a12345678901234567890"
 *         userId:
 *           type: string
 *           example: "671a12345678901234567890"
 *         assignedTo:
 *           type: string
 *           nullable: true
 *           example: "671a12345678901234567891"
 *         status:
 *           type: string
 *           enum: [pending, open, closed]
 *           example: pending
 *         subject:
 *           type: string
 *           example: "Problem with my order"
 *         lastMessage:
 *           type: string
 *           example: "Hello, I need help."
 *         lastMessageAt:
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
 *     CreateConversation:
 *       type: object
 *       required:
 *         - subject
 *       properties:
 *         subject:
 *           type: string
 *           maxLength: 150
 *           example: "Problem with my order"
 *
 *     AssignConversation:
 *       type: object
 *       required:
 *         - assignedTo
 *       properties:
 *         assignedTo:
 *           type: string
 *           example: "671a12345678901234567891"
 *
 *     ConversationResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         data:
 *           $ref: '#/components/schemas/Conversation'
 *
 *     ConversationsResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         count:
 *           type: integer
 *           example: 10
 *         data:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Conversation'
 */

/**
 * @swagger
 * /api/conversation:
 *   get:
 *     summary: Get all conversations
 *     description: Users can see their own conversations. Admins and superAdmins can see all conversations.
 *     tags: [Conversation]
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
 *         description: Conversations retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ConversationsResponse'
 *       401:
 *         description: Unauthorized
 *
 *   post:
 *     summary: Create a new conversation
 *     description: Only users can create conversations. Each user can have only one active conversation.
 *     tags: [Conversation]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateConversation'
 *     responses:
 *       201:
 *         description: Conversation created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ConversationResponse'
 *       400:
 *         description: User already has an active conversation
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Only users can create conversations
 */

/**
 * @swagger
 * /api/conversation/{id}:
 *   get:
 *     summary: Get one conversation
 *     description: Users can access only their own conversations. Admins and superAdmins can access all conversations.
 *     tags: [Conversation]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Conversation MongoDB ID
 *     responses:
 *       200:
 *         description: Conversation retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ConversationResponse'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Conversation not found
 */

/**
 * @swagger
 * /api/conversation/{id}/open:
 *   patch:
 *     summary: Open a pending conversation
 *     description: Only admins and superAdmins can open pending conversations.
 *     tags: [Conversation]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Conversation MongoDB ID
 *     responses:
 *       200:
 *         description: Conversation opened successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ConversationResponse'
 *       400:
 *         description: Only pending conversations can be opened
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Access denied
 *       404:
 *         description: Conversation not found
 */

/**
 * @swagger
 * /api/conversation/{id}/close:
 *   patch:
 *     summary: Close a conversation
 *     description: Only admins and superAdmins can close conversations.
 *     tags: [Conversation]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Conversation MongoDB ID
 *     responses:
 *       200:
 *         description: Conversation closed successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ConversationResponse'
 *       400:
 *         description: Conversation is already closed
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Access denied
 *       404:
 *         description: Conversation not found
 */

/**
 * @swagger
 * /api/conversation/{id}/assign:
 *   patch:
 *     summary: Assign a conversation to an admin
 *     description: Only admins and superAdmins can assign conversations. Closed conversations cannot be assigned.
 *     tags: [Conversation]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Conversation MongoDB ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AssignConversation'
 *     responses:
 *       200:
 *         description: Conversation assigned successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ConversationResponse'
 *       400:
 *         description: Cannot assign a closed conversation
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Access denied
 *       404:
 *         description: Conversation or admin not found
 */
