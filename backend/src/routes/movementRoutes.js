const express = require('express');
const router = express.Router();
const {
  createMovement,
  getMovements,
  getMovementById,
  deleteMovement
} = require('../controllers/movementController');
const { authenticateToken, authorizeRole } = require('../middleware/auth');
const { movementValidation } = require('../middleware/validation');

/**
 * @swagger
 * /api/movements:
 *   post:
 *     summary: Create a new stock movement
 *     tags: [Stock Movements]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - product_id
 *               - type
 *               - qty
 *             properties:
 *               product_id:
 *                 type: integer
 *               type:
 *                 type: string
 *                 enum: [IN, OUT]
 *               qty:
 *                 type: integer
 *                 minimum: 1
 *               note:
 *                 type: string
 *               movement_date:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       201:
 *         description: Stock movement created successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Product not found
 */
router.post('/', authenticateToken, movementValidation, createMovement);

/**
 * @swagger
 * /api/movements:
 *   get:
 *     summary: Get all stock movements (Admin sees all, User sees own)
 *     tags: [Stock Movements]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: product_id
 *         schema:
 *           type: integer
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [IN, OUT]
 *       - in: query
 *         name: start_date
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: end_date
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 50
 *     responses:
 *       200:
 *         description: List of stock movements
 */
router.get('/', authenticateToken, getMovements);

/**
 * @swagger
 * /api/movements/{id}:
 *   get:
 *     summary: Get stock movement by ID
 *     tags: [Stock Movements]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Stock movement details
 *       404:
 *         description: Stock movement not found
 */
router.get('/:id', authenticateToken, getMovementById);

/**
 * @swagger
 * /api/movements/{id}:
 *   delete:
 *     summary: Delete stock movement (Admin only)
 *     tags: [Stock Movements]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Stock movement deleted successfully
 *       403:
 *         description: Forbidden - Admin access required
 *       404:
 *         description: Stock movement not found
 */
router.delete('/:id', authenticateToken, authorizeRole('ADMIN'), deleteMovement);

module.exports = router;
