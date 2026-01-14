# Stock Management System - Backend API

RESTful API for Stock Management System built with Node.js, Express, Sequelize, and MySQL.

## Features

- ✅ User authentication (register/login) with bcrypt password hashing
- ✅ Role-based access control (Admin/User)
- ✅ Products CRUD operations
- ✅ Stock Movements CRUD operations
- ✅ Daily and Monthly reports (CSV/PDF export)
- ✅ Swagger API documentation
- ✅ Comprehensive logging with Winston
- ✅ SQL injection prevention via Sequelize ORM
- ✅ Input validation with express-validator

## Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher) or PostgreSQL
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend root directory:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=stock_management
DB_PORT=3306

JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=24h

PORT=3001
NODE_ENV=development

LOG_LEVEL=info
```

3. Create the MySQL database:
```sql
CREATE DATABASE stock_management;
```

4. Run database migration (creates tables and default users):
```bash
npm run db:migrate
```

This will create:
- All required tables (users, products, stock_movements, logs)
- Default admin user: `admin@stock.com` / `admin123`
- Default regular user: `user@stock.com` / `user123`

## Running the Application

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The API will be available at `http://localhost:3001`

## API Documentation

Once the server is running, visit:
- **Swagger UI**: http://localhost:3001/api-docs

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Products (Admin only for create/update/delete)
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Stock Movements
- `GET /api/movements` - Get all movements (Admin sees all, User sees own)
- `GET /api/movements/:id` - Get movement by ID
- `POST /api/movements` - Create stock movement
- `DELETE /api/movements/:id` - Delete movement (Admin)

### Reports
- `GET /api/reports/daily?date=YYYY-MM-DD&format=csv|pdf` - Generate daily report
- `GET /api/reports/monthly?month=YYYY-MM&format=csv|pdf` - Generate monthly report

## Authentication

Most endpoints require authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Logging

Logs are stored in:
- `logs/combined.log` - All logs
- `logs/error.log` - Error logs only

Logs are also printed to console in development mode.

## Security Features

- Password hashing with bcrypt (10 rounds)
- JWT token-based authentication
- SQL injection prevention via Sequelize ORM
- Input validation on all endpoints
- Role-based access control

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── database.js      # Sequelize configuration
│   │   ├── logger.js        # Winston logger setup
│   │   ├── swagger.js       # Swagger configuration
│   │   └── migrate.js       # Database migration script
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── StockMovement.js
│   │   ├── Log.js
│   │   └── index.js         # Model associations
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── movementController.js
│   │   └── reportController.js
│   ├── middleware/
│   │   ├── auth.js          # JWT authentication
│   │   ├── logging.js       # Request logging
│   │   └── validation.js    # Input validation
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── movementRoutes.js
│   │   └── reportRoutes.js
│   └── app.js               # Express app setup
├── logs/                    # Log files (created at runtime)
├── package.json
├── .env                     # Environment variables (create this)
└── README.md
```

## Testing

Test the API using the Swagger UI at `/api-docs` or use tools like Postman/curl.

### Example: Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@stock.com","password":"admin123"}'
```

### Example: Get Products (with token)
```bash
curl -X GET http://localhost:3001/api/products \
  -H "Authorization: Bearer <your-token>"
```

## Troubleshooting

1. **Database connection error**: Check your `.env` file and ensure MySQL is running
2. **Port already in use**: Change the PORT in `.env` file
3. **Module not found**: Run `npm install` again
4. **Migration fails**: Ensure database exists and credentials are correct
