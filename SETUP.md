# Quick Setup Guide

## Prerequisites

1. **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
2. **MySQL** (v5.7 or higher) - [Download](https://dev.mysql.com/downloads/)
3. **Git** (optional, for version control)

## Step-by-Step Setup

### 1. Database Setup

#### Method 1: Using MySQL Command Line (Recommended)

1. **Start MySQL Server:**
   - If MySQL is installed as a Windows service, it should be running automatically
   - To check/start manually:
     - Press `Win + R`, type `services.msc`, press Enter
     - Find "MySQL" in the services list
     - Right-click → Start (if not running)pn

2. **Open MySQL Command Line:**
   - Press `Win + R`, type `cmd`, press Enter (opens Command Prompt)
   - Navigate to MySQL bin directory (usually one of these):
     ```bash
     cd "C:\Program Files\MySQL\MySQL Server 8.0\bin"
     ```
     OR
     ```bash
     cd "C:\Program Files (x86)\MySQL\MySQL Server 8.0\bin"
     ```
   - Run MySQL client:
     ```bash
     mysql -u root -p
     ```
   - Enter your MySQL root password when prompted

3. **Create the database:**
   ```sql
   CREATE DATABASE stock_management;
   ```

4. **Verify database was created:**
   ```sql
   SHOW DATABASES;
   ```
   You should see `stock_management` in the list

5. **Exit MySQL:**
   ```sql
   EXIT;
   ```

#### Method 2: Using MySQL Workbench (GUI)

1. **Start MySQL Server** (same as Method 1, step 1)

2. **Open MySQL Workbench:**
   - Search for "MySQL Workbench" in Start Menu
   - Open the application

3. **Connect to MySQL:**
   - Click on the connection (usually named "Local instance MySQL" or "root@localhost")
   - Enter your root password if prompted

4. **Create the database:**
   - In the query editor (top panel), type:
     ```sql
     CREATE DATABASE stock_management;
     ```
   - Click the Execute button (⚡ lightning bolt icon) or press `Ctrl + Enter`

5. **Verify database was created:**
   - In the left sidebar, click the refresh icon (🔄) next to "SCHEMAS"
   - You should see `stock_management` in the schemas list

#### Method 3: Using Command Prompt (Alternative)

1. **Start MySQL Server** (same as Method 1, step 1)

2. **Open Command Prompt:**
   - Press `Win + R`, type `cmd`, press Enter

3. **Create database directly (if MySQL bin is in PATH):**
   ```bash
   mysql -u root -p -e "CREATE DATABASE stock_management;"
   ```
   - Enter your MySQL password when prompted

4. **OR navigate to MySQL bin and run:**
   ```bash
   cd "C:\Program Files\MySQL\MySQL Server 8.0\bin"
   mysql -u root -p -e "CREATE DATABASE stock_management;"
   ```

#### Troubleshooting Database Setup

**Problem: "mysql" is not recognized as a command**
- Solution: MySQL bin directory is not in your system PATH. Use the full path or add MySQL bin to PATH.

**Problem: "Access denied for user 'root'@'localhost'"**
- Solution: Make sure you're using the correct password. Try resetting MySQL root password if needed.

**Problem: "Can't connect to MySQL server"**
- Solution: MySQL server is not running. Start it from Windows Services (services.msc).

**Problem: Database already exists error**
- Solution: The database might already be created. You can skip this step or drop it first:
  ```sql
  DROP DATABASE IF EXISTS stock_management;
  CREATE DATABASE stock_management;
  ```

### 2. Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file in the `backend/` directory:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=stock_management
DB_PORT=3306

JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=24h

PORT=3001
NODE_ENV=development

LOG_LEVEL=info
```

**Important:** Replace `your_mysql_password` with your actual MySQL password.

4. Run database migration:
```bash
npm run db:migrate
```

This will:
- Create all database tables
- Create default admin user: `admin@stock.com` / `admin123`
- Create default regular user: `user@stock.com` / `user123`

5. Start backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:3001`
Swagger documentation will be available at `http://localhost:3001/api-docs`

### 3. Frontend Setup

1. Open a **new terminal** window/tab

2. Navigate to frontend directory:
```bash
cd frontend
```

3. Install dependencies:
```bash
npm install
```

4. (Optional) Create `.env` file in the `frontend/` directory:
```env
REACT_APP_API_URL=http://localhost:3001
```

5. Start frontend development server:
```bash
npm start
```

The frontend will automatically open in your browser at `http://localhost:3000`

## Testing the Setup

1. **Login Test:**
   - Go to `http://localhost:3000`
   - You should be redirected to login page
   - Login with:
     - Email: `admin@stock.com`
     - Password: `admin123`

2. **API Documentation Test:**
   - Go to `http://localhost:3001/api-docs`
   - You should see Swagger UI with all API endpoints

3. **Database Test:**
   - Check MySQL: `SELECT * FROM stock_management.users;`
   - You should see the default admin and user accounts

## Troubleshooting

### Backend Issues

**Problem: Database connection failed**
- Solution: Check your `.env` file, ensure MySQL is running, verify database name and credentials

**Problem: Port 3001 already in use**
- Solution: Change `PORT=3001` to a different port in `.env` file, or stop the process using port 3001

**Problem: Migration fails**
- Solution: Ensure database exists, check MySQL user permissions, verify connection settings

**Problem: Module not found errors**
- Solution: Run `npm install` again in the backend directory

### Frontend Issues

**Problem: Cannot connect to API**
- Solution: Ensure backend is running on port 3001, check `REACT_APP_API_URL` in `.env`

**Problem: CORS errors**
- Solution: Backend CORS is already configured, but if issues persist, check backend is running

**Problem: Page not loading**
- Solution: Check browser console for errors, ensure all dependencies are installed

## Default Credentials

After running migration, these accounts are available:

**Admin Account:**
- Email: `admin@stock.com`
- Password: `admin123`
- Role: ADMIN
- Can: CRUD products, view all movements, delete movements, generate reports

**User Account:**
- Email: `user@stock.com`
- Password: `user123`
- Role: USER
- Can: View products, create movements, view own movements, generate reports

⚠️ **Security Note:** Change these default passwords before deploying to production!

## Project Structure Quick Reference

```
project-root/
├── backend/          # Node.js + Express API
│   ├── src/
│   │   ├── config/   # Database, logger, swagger config
│   │   ├── models/   # Sequelize models
│   │   ├── controllers/  # Route handlers
│   │   ├── middleware/   # Auth, validation, logging
│   │   ├── routes/       # API routes
│   │   └── app.js        # Express app
│   └── logs/         # Log files (created automatically)
│
└── frontend/         # React SPA
    ├── public/
    └── src/
        ├── api/      # Axios configuration
        ├── components/   # Reusable components
        ├── context/  # React Context (Auth)
        └── pages/    # Page components
```

## Next Steps

1. ✅ Backend is running on port 3001
2. ✅ Frontend is running on port 3000
3. ✅ Login with admin credentials
4. ✅ Explore the dashboard
5. ✅ Test CRUD operations
6. ✅ Generate reports
7. ✅ Check Swagger documentation at `/api-docs`

## Development Tips

- Use `npm run dev` in backend for auto-reload with nodemon
- Use `npm start` in frontend for auto-reload with React hot reload
- Check `backend/logs/` for application logs
- Use Swagger UI to test API endpoints directly
- Check browser console (F12) for frontend debugging

## Production Deployment

Before deploying to production:

1. Change default passwords
2. Set strong `JWT_SECRET` in `.env`
3. Set `NODE_ENV=production`
4. Update database credentials
5. Configure proper CORS origins
6. Set up HTTPS
7. Configure proper logging levels
8. Build frontend: `npm run build` in frontend directory
