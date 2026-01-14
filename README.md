# Stock Management System

A complete full-stack Stock Management System built with Node.js, Express, React, and MySQL. This project meets all requirements for a university course project including authentication, CRUD operations, reporting, logging, security, and API documentation.

## Project Overview

This system allows administrators and users to manage products, track stock movements (IN/OUT), and generate reports. Built following best practices with proper authentication, role-based access control, input validation, and comprehensive logging.

## Features

### Functional Requirements ✅
- **User Authentication:** Register/login with secure password hashing (bcrypt)
- **Role Separation:** Admin and User roles with different permissions
- **CRUD Operations:** Full CRUD for Products and Stock Movements via REST API
- **SPA Frontend:** React SPA with client-side validation and routing
- **Reporting:** Daily and Monthly reports exportable as CSV or PDF

### Non-Functional Requirements ✅
- **RDBMS:** MySQL database with Sequelize ORM (prevents SQL injection)
- **API Documentation:** Swagger/OpenAPI documentation at `/api-docs`
- **Logging:** Winston logging for actions/errors with file storage
- **Security:** SQL injection prevention, JWT authentication, input validation
- **Version Control:** Git-ready structure with meaningful commits

## Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL (or PostgreSQL)
- **ORM:** Sequelize (prevents SQL injection)
- **Authentication:** JWT + bcrypt
- **Logging:** Winston + Morgan
- **Documentation:** Swagger/OpenAPI
- **Validation:** express-validator

### Frontend
- **Framework:** React 18
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **State Management:** Context API

## Project Structure

```
stock-management-system/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js      # Sequelize config
│   │   │   ├── logger.js        # Winston logger
│   │   │   ├── swagger.js       # Swagger config
│   │   │   └── migrate.js       # DB migration script
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Product.js
│   │   │   ├── StockMovement.js
│   │   │   ├── Log.js
│   │   │   └── index.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── productController.js
│   │   │   ├── movementController.js
│   │   │   └── reportController.js
│   │   ├── middleware/
│   │   │   ├── auth.js          # JWT authentication
│   │   │   ├── logging.js       # Request logging
│   │   │   └── validation.js    # Input validation
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── productRoutes.js
│   │   │   ├── movementRoutes.js
│   │   │   └── reportRoutes.js
│   │   └── app.js               # Express app
│   ├── logs/                    # Log files
│   ├── package.json
│   ├── .env                     # Environment variables
│   └── README.md
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── PrivateRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Products.js
│   │   │   ├── Movements.js
│   │   │   └── Reports.js
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── README.md
│
└── README.md                    # This file
```

## Database Schema

### Users Table
- `id` (PK, INT, AUTO_INCREMENT)
- `name` (VARCHAR(100))
- `email` (VARCHAR(100), UNIQUE)
- `password_hash` (VARCHAR(255))
- `role` (ENUM: 'ADMIN', 'USER')
- `created_at` (DATETIME)

### Products Table
- `id` (PK, INT, AUTO_INCREMENT)
- `sku` (VARCHAR(50), UNIQUE)
- `name` (VARCHAR(200))
- `category` (VARCHAR(100))
- `unit_price` (DECIMAL(10,2))
- `created_at` (DATETIME)

### Stock Movements Table
- `id` (PK, INT, AUTO_INCREMENT)
- `product_id` (FK → products.id)
- `user_id` (FK → users.id)
- `type` (ENUM: 'IN', 'OUT')
- `qty` (INT)
- `note` (TEXT, nullable)
- `movement_date` (DATETIME)
- `created_at` (DATETIME)

### Logs Table (Optional)
- `id` (PK, INT, AUTO_INCREMENT)
- `user_id` (FK → users.id, nullable)
- `action` (VARCHAR(100))
- `level` (ENUM: 'info', 'warn', 'error')
- `message` (TEXT)
- `created_at` (DATETIME)

## Quick Start

### Prerequisites
- Node.js (v14+)
- MySQL (v5.7+) or PostgreSQL
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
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

4. Create database:
```sql
CREATE DATABASE stock_management;
```

5. Run migration (creates tables and default users):
```bash
npm run db:migrate
```

6. Start backend:
```bash
npm run dev
```

Backend will run on `http://localhost:3001`
Swagger docs available at `http://localhost:3001/api-docs`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Create `.env` file:
```env
REACT_APP_API_URL=http://localhost:3001
```

4. Start frontend:
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## Default Users

After running the migration script, these default users are created:

**Admin:**
- Email: `admin@stock.com`
- Password: `admin123`
- Role: ADMIN

**User:**
- Email: `user@stock.com`
- Password: `user123`
- Role: USER

⚠️ **Important:** Change these passwords in production!

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products (Admin: all operations, User: read only)
- `GET /api/products` - Get all products (with pagination, search)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Stock Movements
- `GET /api/movements` - Get all movements (Admin: all, User: own)
- `GET /api/movements/:id` - Get movement by ID
- `POST /api/movements` - Create stock movement
- `DELETE /api/movements/:id` - Delete movement (Admin only)

### Reports
- `GET /api/reports/daily?date=YYYY-MM-DD&format=csv|pdf` - Daily report
- `GET /api/reports/monthly?month=YYYY-MM&format=csv|pdf` - Monthly report

## Role-Based Access

### Admin
- Full CRUD on Products
- View all Stock Movements
- Delete Stock Movements
- Generate all Reports
- Create new users (Admin/User)

### User
- View Products (read-only)
- Create own Stock Movements
- View own Stock Movements
- Generate Reports (own data included)

## Testing Checklist

✅ Admin can register/login
✅ Passwords stored as hashes
✅ Admin can CRUD Products
✅ User can log in and create stock IN/OUT
✅ Daily report download works
✅ Monthly report download works
✅ Swagger shows all endpoints
✅ Server actions/errors are logged
✅ Input validations work (client & server)
✅ App can be started locally following README

## Security Features

- **Password Hashing:** bcrypt with 10 salt rounds
- **SQL Injection Prevention:** Sequelize ORM with parameterized queries
- **JWT Authentication:** Token-based authentication with expiration
- **Input Validation:** express-validator on backend, client-side validation on frontend
- **CORS:** Configured for frontend origin
- **Error Handling:** No sensitive information exposed in errors

## Logging

Logs are stored in `backend/logs/`:
- `combined.log` - All logs
- `error.log` - Error logs only

Logs include:
- HTTP requests (via Morgan)
- Application actions (via Winston)
- Error stack traces
- User actions (stored in database logs table)

## API Documentation

Interactive API documentation is available at:
- **Swagger UI:** http://localhost:3001/api-docs

All endpoints are documented with:
- Request/response schemas
- Authentication requirements
- Example requests
- Error responses

## Team Assignment (3 Students)

### Member 1: Backend Foundation
- Auth + roles + Products CRUD + Swagger ✅

### Member 2: Backend Advanced
- Movements CRUD + Reports (CSV/PDF) + Logging ✅

### Member 3: Frontend
- Login/register + Products page + Movements + Reports UI ✅

## Troubleshooting

### Backend Issues
1. **Database connection failed:** Check `.env` file and MySQL service
2. **Port already in use:** Change PORT in `.env`
3. **Migration fails:** Ensure database exists and user has permissions

### Frontend Issues
1. **API connection error:** Ensure backend is running on port 3001
2. **CORS errors:** Check backend CORS configuration
3. **Login fails:** Check backend logs and verify database setup

## License

This project is built for educational purposes.

## Contact

For questions or issues, please refer to the documentation or check the Swagger API docs at `/api-docs`.
