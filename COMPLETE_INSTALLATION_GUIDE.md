# Complete Installation Guide - Step by Step

This guide will help you install MySQL and run your Stock Management System from start to finish.

---

## Part 1: Install MySQL

### Step 1: Download MySQL Installer

1. **Go to MySQL Download Page:**
   - Open your browser
   - Go to: **https://dev.mysql.com/downloads/installer/**
   
2. **Choose the Installer:**
   - You'll see "MySQL Installer for Windows"
   - Click the **"Download"** button
   - File size: ~400-500 MB
   - Download may take a few minutes

### Step 2: Install MySQL

1. **Run the Installer:**
   - Find the downloaded file: `mysql-installer-community-*.exe`
   - Double-click to run it
   - Windows may ask for permission - click "Yes"

2. **Choose Setup Type:**
   - Select: **"Developer Default"** (recommended)
   - This includes MySQL Server and MySQL Workbench (GUI tool)
   - Click **"Next"**

3. **Check Requirements:**
   - The installer will check for required components
   - If anything is missing, click **"Execute"** to install them
   - Wait until all items show green checkmarks ✅
   - Click **"Next"**

4. **Installation Process:**
   - Click **"Execute"** to start installation
   - Wait for installation to complete (this takes 5-10 minutes)
   - All items should show "Complete"
   - Click **"Next"**

5. **Product Configuration:**
   - Click **"Next"** to start configuration

6. **Type and Networking:**
   - Select: **"Standalone MySQL Server / Classic MySQL Replication"**
   - Click **"Next"**

7. **Authentication Method:**
   - Select: **"Use Strong Password Encryption"**
   - Click **"Next"**

8. **Accounts and Roles:**
   - ⚠️ **IMPORTANT:** Set a root password
     - **Enter password:** (choose a password - remember this!)
     - **Confirm password:** (enter the same password again)
   - **Example:** Use something like `root123` or `MyPassword123`
   - ⚠️ **WRITE DOWN THIS PASSWORD** - you'll need it later!
   - Click **"Next"**

9. **Windows Service:**
   - ✅ Make sure **"Configure MySQL Server as a Windows Service"** is checked
   - Service Name: **MySQL80** (default - this is fine)
   - ✅ Make sure **"Start the MySQL Server at System Startup"** is checked
   - Click **"Next"**

10. **Apply Configuration:**
    - Click **"Execute"** to apply all settings
    - Wait for all steps to complete (green checkmarks)
    - Click **"Finish"**

11. **Product Configuration Complete:**
    - Click **"Next"** through any remaining screens
    - Click **"Finish"** when done

### Step 3: Verify MySQL Installation

1. **Open Command Prompt:**
   - Press `Windows Key + R`
   - Type: `cmd`
   - Press Enter

2. **Test MySQL Service:**
   - Run this command (as Administrator if needed):
     ```bash
     net start MySQL80
     ```
   - You should see: **"The MySQL80 service was started successfully."**

3. **Test MySQL Connection:**
   - Open a new Command Prompt
   - Navigate to MySQL (usually):
     ```bash
     cd "C:\Program Files\MySQL\MySQL Server 8.0\bin"
     ```
   - Connect to MySQL:
     ```bash
     mysql -u root -p
     ```
   - Enter your root password (the one you set during installation)
   - You should see: `mysql>`
   - Type `exit` and press Enter to quit

✅ **MySQL is now installed and running!**

---

## Part 2: Create Database

### Step 1: Open MySQL

**Option A: Using MySQL Command Line**

1. Open Command Prompt
2. Navigate to MySQL bin folder:
   ```bash
   cd "C:\Program Files\MySQL\MySQL Server 8.0\bin"
   ```
3. Connect to MySQL:
   ```bash
   mysql -u root -p
   ```
4. Enter your MySQL root password

**Option B: Using MySQL Workbench (Easier)**

1. Press `Windows Key`
2. Type: `MySQL Workbench`
3. Click "MySQL Workbench"
4. Click on the connection (usually "Local instance MySQL" or "root@localhost")
5. Enter your root password

### Step 2: Create the Database

In MySQL (command line or Workbench), run:

```sql
CREATE DATABASE stock_management;
```

**Using Command Line:**
- Type the command above
- Press Enter
- You should see: `Query OK, 1 row affected`

**Using MySQL Workbench:**
- Type the command in the query editor
- Click the Execute button (⚡ lightning bolt icon)
- You should see: `Query OK, 1 row affected`

### Step 3: Verify Database Created

Run this command:

```sql
SHOW DATABASES;
```

You should see `stock_management` in the list.

### Step 4: Exit MySQL

**Command Line:**
```sql
EXIT;
```

**Workbench:**
- Just close the window or disconnect

✅ **Database is created!**

---

## Part 3: Backend Setup

### Step 1: Navigate to Backend Folder

1. Open Command Prompt or PowerShell
2. Navigate to your project:
   ```bash
   cd "C:\Users\Sachith\Desktop\New folder\backend"
   ```

### Step 2: Create/Update .env File

1. **Check if .env file exists:**
   - In your file explorer, go to: `C:\Users\Sachith\Desktop\New folder\backend`
   - Look for a file named `.env`
   - If it doesn't exist, create a new file named `.env`

2. **Open .env file** (use Notepad or any text editor)

3. **Add/Update these settings:**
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

4. **⚠️ IMPORTANT:** Replace `your_mysql_password_here` with the MySQL root password you set during installation!
   
   **Example:**
   ```env
   DB_PASSWORD=root123
   ```

5. **Save the file**

### Step 3: Make Sure MySQL is Running

Before starting backend, ensure MySQL is running:

1. **Check MySQL Service:**
   - Press `Windows Key + R`
   - Type: `services.msc`
   - Press Enter
   - Find "MySQL80" in the list
   - Status should be "Running"
   - If it's "Stopped", right-click → Start

2. **OR start from Command Prompt (as Administrator):**
   ```bash
   net start MySQL80
   ```

### Step 4: Run Database Migration

This creates all the tables and default users:

1. **In the backend folder** (Command Prompt/PowerShell):
   ```bash
   npm run db:migrate
   ```

2. **You should see:**
   ```
   Starting database migration...
   Database connection established
   Database tables created/updated
   Default admin user created: admin@stock.com / admin123
   Default regular user created: user@stock.com / user123
   Migration completed successfully!
   ```

✅ **Database tables are created!**

### Step 5: Start Backend Server

1. **In the backend folder** (same terminal):
   ```bash
   npm run dev
   ```

2. **You should see:**
   ```
   Database connection established successfully
   Database models synchronized
   Server is running on port 3001
   Swagger documentation available at http://localhost:3001/api-docs
   ```

3. **✅ Backend is running!**
   - **Keep this terminal open!**
   - Backend is now running at: `http://localhost:3001`

---

## Part 4: Frontend Setup

### Step 1: Open New Terminal

1. **Open a NEW Command Prompt/PowerShell window**
   - ⚠️ **Keep the backend terminal running!**
   - Don't close the backend terminal

### Step 2: Navigate to Frontend Folder

```bash
cd "C:\Users\Sachith\Desktop\New folder\frontend"
```

### Step 3: Start Frontend Server

```bash
npm start
```

### Step 4: Frontend Should Start

1. **You should see:**
   ```
   Compiled successfully!
   You can now view stock-management-frontend in the browser.
   Local:            http://localhost:3000
   ```

2. **Browser should open automatically** at `http://localhost:3000`

3. **✅ Frontend is running!**
   - **Keep this terminal open too!**

---

## Part 5: Access the Application

### Login Page

1. **Browser should open at:** `http://localhost:3000`
2. **You'll see the login page**
3. **Use these credentials:**
   - **Email:** `admin@stock.com`
   - **Password:** `admin123`

4. **Click Login**

5. **✅ You're in!** You should see the dashboard.

### Additional Access Points

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:3001
- **API Documentation (Swagger):** http://localhost:3001/api-docs

---

## Quick Reference - Commands Summary

### MySQL
```bash
# Start MySQL service (as Administrator)
net start MySQL80

# Connect to MySQL
cd "C:\Program Files\MySQL\MySQL Server 8.0\bin"
mysql -u root -p
```

### Backend
```bash
cd "C:\Users\Sachith\Desktop\New folder\backend"
npm run db:migrate    # Run once to create tables
npm run dev           # Start backend server
```

### Frontend
```bash
cd "C:\Users\Sachith\Desktop\New folder\frontend"
npm start             # Start frontend server
```

---

## Troubleshooting

### MySQL Issues

**Problem: "The service name is invalid"**
- MySQL is not installed
- Go back to Part 1 and install MySQL

**Problem: "Access denied for user 'root'@'localhost'"**
- Wrong password in `.env` file
- Make sure `DB_PASSWORD` in `backend\.env` matches your MySQL root password

**Problem: MySQL service won't start**
- Run Command Prompt as Administrator
- Try: `net start MySQL80`

### Backend Issues

**Problem: "connect ECONNREFUSED ::1:3306"**
- MySQL is not running
- Start MySQL: `net start MySQL80` (as Administrator)

**Problem: "Unknown database 'stock_management'"**
- Database doesn't exist
- Go back to Part 2 and create the database

**Problem: Port 3001 already in use**
- Another process is using port 3001
- Close other Node.js processes or change PORT in `.env`

### Frontend Issues

**Problem: "Proxy error: Could not proxy request..."**
- Backend is not running
- Make sure backend terminal shows "Server is running on port 3001"
- Start backend first: `cd backend` → `npm run dev`

**Problem: Port 3000 already in use**
- Another app is using port 3000
- Close other apps or kill the process

---

## Stopping the Servers

- **Backend:** In backend terminal, press `Ctrl + C`
- **Frontend:** In frontend terminal, press `Ctrl + C`
- **MySQL:** Leave it running (runs as a Windows service)

---

## Complete Checklist

Before running the application:

- [ ] MySQL is installed
- [ ] MySQL service is running
- [ ] Database `stock_management` is created
- [ ] `backend\.env` file exists with correct MySQL password
- [ ] `npm run db:migrate` completed successfully
- [ ] Backend server is running (`npm run dev`)
- [ ] Frontend server is running (`npm start`)
- [ ] Can access http://localhost:3000
- [ ] Can login with `admin@stock.com` / `admin123`

---

## Summary

**Complete Order of Operations:**

1. ✅ Install MySQL
2. ✅ Start MySQL service
3. ✅ Create `stock_management` database
4. ✅ Update `backend\.env` with MySQL password
5. ✅ Run `npm run db:migrate` (creates tables)
6. ✅ Run `npm run dev` in backend folder (start backend)
7. ✅ Run `npm start` in frontend folder (start frontend - new terminal)
8. ✅ Open browser → http://localhost:3000
9. ✅ Login with `admin@stock.com` / `admin123`
10. ✅ Done! 🎉

---

**That's it! Follow these steps and everything should work. Good luck!** 🚀
