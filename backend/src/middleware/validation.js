const { body, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      error: 'Validation failed', 
      errors: errors.array() 
    });
  }
  next();
};

const registerValidation = [
  body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  handleValidationErrors
];

const loginValidation = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
  handleValidationErrors
];

const productValidation = [
  body('sku').trim().isLength({ min: 1, max: 50 }).withMessage('SKU must be between 1 and 50 characters'),
  body('name').trim().isLength({ min: 1, max: 200 }).withMessage('Name must be between 1 and 200 characters'),
  body('category').trim().isLength({ min: 1, max: 100 }).withMessage('Category must be between 1 and 100 characters'),
  body('unit_price').isFloat({ min: 0 }).withMessage('Unit price must be a positive number'),
  handleValidationErrors
];

const movementValidation = [
  body('product_id').isInt({ min: 1 }).withMessage('Valid product ID is required'),
  body('type').isIn(['IN', 'OUT']).withMessage('Type must be IN or OUT'),
  body('qty').isInt({ min: 1 }).withMessage('Quantity must be a positive integer'),
  body('note').optional().isString().withMessage('Note must be a string'),
  body('movement_date').optional().isISO8601().withMessage('Movement date must be a valid date'),
  handleValidationErrors
];

module.exports = {
  registerValidation,
  loginValidation,
  productValidation,
  movementValidation
};
