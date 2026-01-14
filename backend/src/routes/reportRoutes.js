const express = require('express');
const router = express.Router();
const { generateDailyReport, generateMonthlyReport } = require('../controllers/reportController');
const { authenticateToken } = require('../middleware/auth');

/**
 * @swagger
 * /api/reports/daily:
 *   get:
 *     summary: Generate daily stock report
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: date
 *         required: true
 *         schema:
 *           type: string
 *           format: date
 *           example: "2026-01-10"
 *       - in: query
 *         name: format
 *         schema:
 *           type: string
 *           enum: [csv, pdf]
 *           default: csv
 *     responses:
 *       200:
 *         description: Report file generated successfully
 *         content:
 *           text/csv:
 *             schema:
 *               type: string
 *           application/pdf:
 *             schema:
 *               type: string
 *               format: binary
 *       400:
 *         description: Invalid date parameter
 */
router.get('/daily', authenticateToken, generateDailyReport);

/**
 * @swagger
 * /api/reports/monthly:
 *   get:
 *     summary: Generate monthly stock report
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: month
 *         required: true
 *         schema:
 *           type: string
 *           format: YYYY-MM
 *           example: "2026-01"
 *       - in: query
 *         name: format
 *         schema:
 *           type: string
 *           enum: [csv, pdf]
 *           default: csv
 *     responses:
 *       200:
 *         description: Report file generated successfully
 *         content:
 *           text/csv:
 *             schema:
 *               type: string
 *           application/pdf:
 *             schema:
 *               type: string
 *               format: binary
 *       400:
 *         description: Invalid month parameter
 */
router.get('/monthly', authenticateToken, generateMonthlyReport);

module.exports = router;
