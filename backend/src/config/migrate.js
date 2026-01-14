const sequelize = require('./database');
const { User, Product, StockMovement, Log } = require('../models');

async function migrate() {
  try {
    console.log('Starting database migration...');
    
    await sequelize.authenticate();
    console.log('Database connection established');

    // Sync all models (creates tables)
    await sequelize.sync({ alter: true });
    console.log('Database tables created/updated');

    // Create default admin user if it doesn't exist
    const adminExists = await User.findOne({ where: { email: 'admin@stock.com' } });
    if (!adminExists) {
      await User.create({
        name: 'Admin User',
        email: 'admin@stock.com',
        password_hash: 'admin123', // Will be hashed by beforeCreate hook
        role: 'ADMIN'
      });
      console.log('Default admin user created: admin@stock.com / admin123');
    }

    // Create default regular user if it doesn't exist
    const userExists = await User.findOne({ where: { email: 'user@stock.com' } });
    if (!userExists) {
      await User.create({
        name: 'Regular User',
        email: 'user@stock.com',
        password_hash: 'user123', // Will be hashed by beforeCreate hook
        role: 'USER'
      });
      console.log('Default regular user created: user@stock.com / user123');
    }

    console.log('Migration completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

migrate();
