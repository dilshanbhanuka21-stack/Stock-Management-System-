const { Product, Log } = require('../models');
const logger = require('../config/logger');
const { Op } = require('sequelize');

const createProduct = async (req, res) => {
  try {
    const { sku, name, category, unit_price } = req.body;

    // Check if SKU already exists
    const existingProduct = await Product.findOne({ where: { sku } });
    if (existingProduct) {
      logger.warn('Product creation failed: SKU already exists', { sku, userId: req.user.id });
      return res.status(400).json({ error: 'SKU already exists' });
    }

    const product = await Product.create({
      sku,
      name,
      category,
      unit_price
    });

    logger.info('Product created successfully', { productId: product.id, sku, userId: req.user.id });

    await Log.create({
      user_id: req.user.id,
      action: 'PRODUCT_CREATED',
      level: 'info',
      message: `Product ${product.sku} (${product.name}) created`
    });

    res.status(201).json({
      message: 'Product created successfully',
      product
    });
  } catch (error) {
    logger.error('Product creation error', { error: error.message, stack: error.stack, userId: req.user.id });
    res.status(500).json({ error: 'Failed to create product', details: error.message });
  }
};

const getProducts = async (req, res) => {
  try {
    const { search, category, page = 1, limit = 50 } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { sku: { [Op.like]: `%${search}%` } }
      ];
    }
    if (category) {
      where.category = category;
    }

    const { count, rows } = await Product.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['created_at', 'DESC']]
    });

    logger.info('Products fetched', { count, userId: req.user.id });

    res.json({
      products: rows,
      total: count,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(count / limit)
    });
  } catch (error) {
    logger.error('Get products error', { error: error.message, stack: error.stack });
    res.status(500).json({ error: 'Failed to fetch products', details: error.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByPk(id);

    if (!product) {
      logger.warn('Product not found', { productId: id });
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ product });
  } catch (error) {
    logger.error('Get product error', { error: error.message, stack: error.stack });
    res.status(500).json({ error: 'Failed to fetch product', details: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { sku, name, category, unit_price } = req.body;

    const product = await Product.findByPk(id);
    if (!product) {
      logger.warn('Product update failed: Product not found', { productId: id });
      return res.status(404).json({ error: 'Product not found' });
    }

    // Check if SKU is being changed and if new SKU already exists
    if (sku && sku !== product.sku) {
      const existingProduct = await Product.findOne({ where: { sku } });
      if (existingProduct) {
        logger.warn('Product update failed: SKU already exists', { sku, productId: id });
        return res.status(400).json({ error: 'SKU already exists' });
      }
    }

    await product.update({
      sku: sku || product.sku,
      name: name || product.name,
      category: category || product.category,
      unit_price: unit_price !== undefined ? unit_price : product.unit_price
    });

    logger.info('Product updated successfully', { productId: id, userId: req.user.id });

    await Log.create({
      user_id: req.user.id,
      action: 'PRODUCT_UPDATED',
      level: 'info',
      message: `Product ${product.sku} updated`
    });

    res.json({
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    logger.error('Product update error', { error: error.message, stack: error.stack, userId: req.user.id });
    res.status(500).json({ error: 'Failed to update product', details: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByPk(id);

    if (!product) {
      logger.warn('Product deletion failed: Product not found', { productId: id });
      return res.status(404).json({ error: 'Product not found' });
    }

    await product.destroy();

    logger.info('Product deleted successfully', { productId: id, userId: req.user.id });

    await Log.create({
      user_id: req.user.id,
      action: 'PRODUCT_DELETED',
      level: 'info',
      message: `Product ${product.sku} deleted`
    });

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    logger.error('Product deletion error', { error: error.message, stack: error.stack, userId: req.user.id });
    res.status(500).json({ error: 'Failed to delete product', details: error.message });
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
};
