/**
 * @swagger
 * tags:
 *   name: ReturnRefund
 *   description: Product return and refund management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     ReturnRefundItem:
 *       type: object
 *       required:
 *         - productId
 *         - productVariantId
 *         - productTitle
 *         - quantity
 *         - unitPrice
 *         - totalPrice
 *       properties:
 *         productId:
 *           type: string
 *           example: 695a12345678901234567890
 *         productVariantId:
 *           type: string
 *           example: 695b12345678901234567890
 *         productTitle:
 *           type: object
 *         productImages:
 *           type: array
 *           items:
 *             type: string
 *         quantity:
 *           type: integer
 *           minimum: 1
 *           example: 1
 *         unitPrice:
 *           type: number
 *           example: 2500000
 *         totalPrice:
 *           type: number
 *           example: 2500000
 *
 *     CreateReturnRefund:
 *       type: object
 *       required:
 *         - orderId
 *         - items
 *         - reason
 *       properties:
 *         orderId:
 *           type: string
 *           example: 695a12345678901234567890
 *         items:
 *           type: array
 *           items:
 *             type: object
 *             required:
 *               - productVariantId
 *               - quantity
 *             properties:
 *               productVariantId:
 *                 type: string
 *                 example: 695b12345678901234567890
 *               quantity:
 *                 type: integer
 *                 example: 1
 *         reason:
 *           type: string
 *           example: Product is damaged
 *         description:
 *           type: string
 *           example: The product arrived with a damaged surface.
 *         images:
 *           type: array
 *           items:
 *             type: string
 *
 *     ReviewReturnRefund:
 *       type: object
 *       required:
 *         - status
 *       properties:
 *         status:
 *           type: string
 *           enum: [approved, rejected]
 *           example: approved
 *         approvedRefundAmount:
 *           type: number
 *           example: 2500000
 *         adminNote:
 *           type: string
 *           example: Return request approved
 *
 *     ReturnRefundResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *         message:
 *           type: string
 *           example: Return request created successfully
 */

/**
 * @swagger
 * /api/return-refund:
 *   post:
 *     summary: Create a return request
 *     tags: [ReturnRefund]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateReturnRefund'
 *     responses:
 *       201:
 *         description: Return request created successfully
 *       400:
 *         description: Invalid request or order is not eligible
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Order or payment not found
 *
 * /api/return-refund/my:
 *   get:
 *     summary: Get current user's return requests
 *     tags: [ReturnRefund]
 *     security:
 *       - bearerAuth: []
 *     parameters:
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
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, approved, rejected, received, refunded, cancelled]
 *     responses:
 *       200:
 *         description: User return requests
 *       401:
 *         description: Unauthorized
 *
 * /api/return-refund/admin:
 *   get:
 *     summary: Get all return requests (Admin)
 *     tags: [ReturnRefund]
 *     security:
 *       - bearerAuth: []
 *     parameters:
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
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, approved, rejected, received, refunded, cancelled]
 *       - in: query
 *         name: orderId
 *         schema:
 *           type: string
 *       - in: query
 *         name: userId
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: All return requests
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 *
 * /api/return-refund/{id}:
 *   get:
 *     summary: Get one return request
 *     tags: [ReturnRefund]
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
 *         description: Return request details
 *       403:
 *         description: Access denied
 *       404:
 *         description: Return request not found
 *
 *   delete:
 *     summary: Delete a return request (Admin)
 *     tags: [ReturnRefund]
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
 *         description: Return request deleted
 *       400:
 *         description: Processed requests cannot be deleted
 *       404:
 *         description: Return request not found
 *
 * /api/return-refund/{id}/cancel:
 *   patch:
 *     summary: Cancel a pending return request
 *     tags: [ReturnRefund]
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
 *         description: Return request cancelled
 *       400:
 *         description: Request cannot be cancelled
 *       404:
 *         description: Return request not found
 *
 * /api/return-refund/{id}/review:
 *   patch:
 *     summary: Approve or reject a return request (Admin)
 *     tags: [ReturnRefund]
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
 *             $ref: '#/components/schemas/ReviewReturnRefund'
 *     responses:
 *       200:
 *         description: Request reviewed successfully
 *       400:
 *         description: Invalid status or refund amount
 *       404:
 *         description: Return request not found
 *
 * /api/return-refund/{id}/received:
 *   patch:
 *     summary: Mark returned products as received (Admin)
 *     tags: [ReturnRefund]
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
 *         description: Products marked as received
 *       400:
 *         description: Request is not approved
 *       404:
 *         description: Return request not found
 *
 * /api/return-refund/{id}/refund:
 *   patch:
 *     summary: Record refund (Admin)
 *     description: Records the refund in the database. Actual gateway transfer must be performed separately.
 *     tags: [ReturnRefund]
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
 *         description: Refund recorded
 *       400:
 *         description: Request is not ready for refund
 *       404:
 *         description: Return request or payment not found
 */
