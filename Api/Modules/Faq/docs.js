/**
 * @swagger
 * tags:
 *   name: FAQ
 *   description: Frequently Asked Questions management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     LocalizedText:
 *       type: object
 *       required:
 *         - fa
 *         - en
 *       properties:
 *         fa:
 *           type: string
 *           example: چگونه سفارش ثبت کنم؟
 *         en:
 *           type: string
 *           example: How can I place an order?
 *
 *     FAQ:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         question:
 *           $ref: '#/components/schemas/LocalizedText'
 *         answer:
 *           $ref: '#/components/schemas/LocalizedText'
 *         category:
 *           $ref: '#/components/schemas/LocalizedText'
 *         isPublished:
 *           type: boolean
 *           example: true
 *         order:
 *           type: integer
 *           example: 1
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *
 *     CreateFAQ:
 *       type: object
 *       required:
 *         - question
 *         - answer
 *         - category
 *       properties:
 *         question:
 *           $ref: '#/components/schemas/LocalizedText'
 *         answer:
 *           $ref: '#/components/schemas/LocalizedText'
 *         category:
 *           $ref: '#/components/schemas/LocalizedText'
 *         isPublished:
 *           type: boolean
 *           default: true
 *         order:
 *           type: integer
 *           minimum: 0
 *           default: 0
 *
 *     UpdateFAQ:
 *       type: object
 *       properties:
 *         question:
 *           $ref: '#/components/schemas/LocalizedText'
 *         answer:
 *           $ref: '#/components/schemas/LocalizedText'
 *         category:
 *           $ref: '#/components/schemas/LocalizedText'
 *         isPublished:
 *           type: boolean
 *         order:
 *           type: integer
 *           minimum: 0
 */

/**
 * @swagger
 * /api/faq:
 *   get:
 *     summary: Get all published FAQs
 *     tags: [FAQ]
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by Persian or English category
 *     responses:
 *       200:
 *         description: Published FAQs retrieved successfully
 *
 *   post:
 *     summary: Create FAQ
 *     tags: [FAQ]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateFAQ'
 *     responses:
 *       201:
 *         description: FAQ created successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *
 * /api/faq/admin:
 *   get:
 *     summary: Get all FAQs for admin
 *     tags: [FAQ]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: isPublished
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: FAQs retrieved successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *
 * /api/faq/{id}:
 *   get:
 *     summary: Get one FAQ
 *     tags: [FAQ]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: FAQ retrieved successfully
 *       404:
 *         description: FAQ not found
 *
 *   patch:
 *     summary: Update FAQ
 *     tags: [FAQ]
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
 *             $ref: '#/components/schemas/UpdateFAQ'
 *     responses:
 *       200:
 *         description: FAQ updated successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: FAQ not found
 *
 *   delete:
 *     summary: Delete FAQ
 *     tags: [FAQ]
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
 *         description: FAQ deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: FAQ not found
 */
