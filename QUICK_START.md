# Quick Start Guide - Stock Management System

Your project is already downloaded and dependencies are installed! Follow these steps to run it:

## ✅ Step 1: Create Backend Environment File

1. Navigate to the `backend` folder
2. Create a file named `.env` (not `.env.example`)
3. Copy and paste this content into `.env`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=stock_management
DB_PORT=3306

JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=24h

PORT=3001
NODE_ENV=development

LOG_LEVEL=info
```

**⚠️ Important:** Replace `your_mysql_password_here` with your actual MySQL password!

## ✅ Step 2: Set Up Database

1. Open MySQL (command line or MySQL Workbench)
2. Create the database:
```sql
CREATE DATABASE stock_management;
```

3. Make sure MySQL is running on your computer

## ✅ Step 3: Run Database Migration

Open a terminal/command prompt in the `backend` folder and run:

```bash
npm run db:migrate
```

This will:
- Create all database tables
- Create default admin user: `admin@stock.com` / `admin123`
- Create default regular user: `user@stock.com` / `user123`

## ✅ Step 4: Start Backend Server

In the `backend` folder, run:

```bash
npm run dev
```

The backend will start on `http://localhost:3001`

You should see:
- ✅ Database connection established
- ✅ Database models synchronized
- ✅ Server running on port 3001

## ✅ Step 5: Start Frontend (New Terminal)

Open a **new terminal window**, navigate to the `frontend` folder, and run:

```bash
npm start
```

The frontend will automatically open in your browser at `http://localhost:3000`

## 🎉 Step 6: Login and Test

1. The app will open at `http://localhost:3000`
2. You'll be redirected to the login page
3. Login with admin credentials:
   - **Email:** `admin@stock.com`
   - **Password:** `admin123`

## 📚 Additional Resources

- **API Documentation (Swagger):** `http://localhost:3001/api-docs`
- **Main README:** See `README.md` for full documentation
- **Setup Guide:** See `SETUP.md` for detailed setup instructions
- **Requirements Checklist:** See `REQUIREMENTS_CHECKLIST.md` to verify all features

## 🛠️ Troubleshooting

### If backend won't start:
- ✅ Check MySQL is running
- ✅ Verify `.env` file exists in `backend` folder
- ✅ Check database credentials in `.env`
- ✅ Make sure database `stock_management` exists

### If frontend won't start:
- ✅ Make sure backend is running first (port 3001)
- ✅ Check if port 3000 is available
- ✅ Try deleting `node_modules` and running `npm install` again

### If you get database errors:
- ✅ Make sure MySQL is running
- ✅ Check database user has proper permissions
- ✅ Verify database name matches `.env` file

## 📁 Project Structure

```
New folder/
├── backend/          ← Backend API (Node.js + Express)
│   ├── src/
│   ├── package.json
│   └── .env          ← Create this file!
│
├── frontend/         ← Frontend App (React)
│   ├── src/
│   └── package.json
│
├── README.md         ← Full documentation
├── SETUP.md          ← Detailed setup guide
└── QUICK_START.md    ← This file
```

## 🚀 Next Steps After Setup

1. ✅ Login with admin account
2. ✅ Create some products
3. ✅ Create stock movements (IN/OUT)
4. ✅ Generate daily/monthly reports
5. ✅ Check Swagger API docs at `/api-docs`
6. ✅ Explore the dashboard and features

## 💡 Tips

- Keep backend terminal running while developing
- Keep frontend terminal running while developing
- Backend auto-reloads with nodemon
- Frontend auto-reloads with React hot reload
- Check `backend/logs/` folder for application logs

---

**Need Help?** Check `SETUP.md` for detailed troubleshooting or see `README.md` for complete documentation.
