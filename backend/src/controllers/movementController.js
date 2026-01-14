const { StockMovement, Product, User, Log } = require('../models');
const logger = require('../config/logger');
const { Op } = require('sequelize');

const createMovement = async (req, res) => {
  try {
    const { product_id, type, qty, note, movement_date } = req.body;
    const user_id = req.user.id;

    // Verify product exists
    const product = await Product.findByPk(product_id);
    if (!product) {
      logger.warn('Movement creation failed: Product not found', { productId: product_id, userId: user_id });
      return res.status(404).json({ error: 'Product not found' });
    }

    const movement = await StockMovement.create({
      product_id,
      user_id,
      type,
      qty,
      note: note || null,
      movement_date: movement_date ? new Date(movement_date) : new Date()
    });

    // Load related data for response
    await movement.reload({
      include: [
        { model: Product, as: 'product' },
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] }
      ]
    });

    logger.info('Stock movement created successfully', { movementId: movement.id, type, qty, userId: user_id });

    await Log.create({
      user_id: user_id,
      action: 'STOCK_MOVEMENT_CREATED',
      level: 'info',
      message: `Stock ${type} movement created for product ${product.sku}: ${qty} units`
    });

    res.status(201).json({
      message: 'Stock movement created successfully',
      movement
    });
  } catch (error) {
    logger.error('Movement creation error', { error: error.message, stack: error.stack, userId: req.user.id });
    res.status(500).json({ error: 'Failed to create stock movement', details: error.message });
  }
};

const getMovements = async (req, res) => {
  try {
    const { product_id, type, start_date, end_date, page = 1, limit = 50 } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    
    // Regular users can only see their own movements
    if (req.user.role === 'USER') {
      where.user_id = req.user.id;
    }

    if (product_id) {
      where.product_id = product_id;
    }
    if (type) {
      where.type = type;
    }
    if (start_date || end_date) {
      where.movement_date = {};
      if (start_date) {
        where.movement_date[Op.gte] = new Date(start_date);
      }
      if (end_date) {
        where.movement_date[Op.lte] = new Date(end_date);
      }
    }

    const { count, rows } = await StockMovement.findAndCountAll({
      where,
      include: [
        { model: Product, as: 'product', attributes: ['id', 'sku', 'name', 'category', 'unit_price'] },
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] }
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['movement_date', 'DESC']]
    });

    logger.info('Stock movements fetched', { count, userId: req.user.id, role: req.user.role });

    res.json({
      movements: rows,
      total: count,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(count / limit)
    });
  } catch (error) {
    logger.error('Get movements error', { error: error.message, stack: error.stack });
    res.status(500).json({ error: 'Failed to fetch stock movements', details: error.message });
  }
};

const getMovementById = async (req, res) => {
  try {
    const { id } = req.params;
    const where = { id };
    
    // Regular users can only see their own movements
    if (req.user.role === 'USER') {
      where.user_id = req.user.id;
    }

    const movement = await StockMovement.findOne({
      where,
      include: [
        { model: Product, as: 'product' },
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] }
      ]
    });

    if (!movement) {
      logger.warn('Movement not found', { movementId: id, userId: req.user.id });
      return res.status(404).json({ error: 'Stock movement not found' });
    }

    res.json({ movement });
  } catch (error) {
    logger.error('Get movement error', { error: error.message, stack: error.stack });
    res.status(500).json({ error: 'Failed to fetch stock movement', details: error.message });
  }
};

const deleteMovement = async (req, res) => {
  try {
    const { id } = req.params;
    const where = { id };
    
    // Only admins can delete movements
    const movement = await StockMovement.findOne({
      where,
      include: [{ model: Product, as: 'product' }]
    });

    if (!movement) {
      logger.warn('Movement deletion failed: Movement not found', { movementId: id });
      return res.status(404).json({ error: 'Stock movement not found' });
    }

    await movement.destroy();

    logger.info('Stock movement deleted successfully', { movementId: id, userId: req.user.id });

    await Log.create({
      user_id: req.user.id,
      action: 'STOCK_MOVEMENT_DELETED',
      level: 'info',
      message: `Stock movement ${id} deleted`
    });

    res.json({ message: 'Stock movement deleted successfully' });
  } catch (error) {
    logger.error('Movement deletion error', { error: error.message, stack: error.stack, userId: req.user.id });
    res.status(500).json({ error: 'Failed to delete stock movement', details: error.message });
  }
};

module.exports = {
  createMovement,
  getMovements,
  getMovementById,
  deleteMovement
};
