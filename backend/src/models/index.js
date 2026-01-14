const User = require('./User');
const Product = require('./Product');
const StockMovement = require('./StockMovement');
const Log = require('./Log');

// Define associations
StockMovement.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });
StockMovement.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Product.hasMany(StockMovement, { foreignKey: 'product_id', as: 'movements' });
User.hasMany(StockMovement, { foreignKey: 'user_id', as: 'movements' });
User.hasMany(Log, { foreignKey: 'user_id', as: 'logs' });

module.exports = {
  User,
  Product,
  StockMovement,
  Log
};
