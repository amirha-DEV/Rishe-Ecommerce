/**
 * @swagger
 * tags:
 *   name: Currency
 *   description: Currency exchange rate management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Currency:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         provider:
 *           type: string
 *           example: nerkhara
 *         currencyCode:
 *           type: string
 *           example: USD
 *         rateToman:
 *           type: number
 *           example: 289215
 *         rateUnit:
 *           type: string
 *           example: IRT
 *         sourceUpdatedAt:
 *           type: string
 *           format: date-time
 *         fetchedAt:
 *           type: string
 *           format: date-time
 *         isStale:
 *           type: boolean
 *           example: false
 *         sourceUrl:
 *           type: string
 *         apiUrl:
 *           type: string
 */

/**
 * @swagger
 * /api/currency:
 *   get:
 *     summary: Get current USD exchange rate
 *     tags: [Currency]
 *     parameters:
 *       - in: query
 *         name: currencyCode
 *         schema:
 *           type: string
 *           enum: [USD]
 *         required: false
 *     responses:
 *       200:
 *         description: Exchange rate retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Currency'
 *       400:
 *         description: Invalid currency code
 *       503:
 *         description: Exchange rate is not available
 */

/**
 * @swagger
 * /api/currency/refresh:
 *   post:
 *     summary: Refresh USD exchange rate
 *     description: Fetches the latest USD rate from NerkhAra.
 *     tags: [Currency]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Exchange rate updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/Currency'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 *       503:
 *         description: Unable to refresh exchange rate
 */
