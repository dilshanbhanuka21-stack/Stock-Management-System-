# Stock Management System - Frontend

React Single Page Application (SPA) for Stock Management System.

## Features

- ✅ User authentication (login/register)
- ✅ Role-based UI (Admin/User views)
- ✅ Products management (list, create, edit, delete)
- ✅ Stock Movements (create IN/OUT movements, view list)
- ✅ Reports download (daily/monthly in CSV/PDF)
- ✅ Client-side validation
- ✅ Responsive design
- ✅ Protected routes

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend API running on http://localhost:3001

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the frontend root directory (optional):
```env
REACT_APP_API_URL=http://localhost:3001
```

If not provided, the app will use `http://localhost:3001` as the default API URL.

## Running the Application

### Development mode:
```bash
npm start
```

The app will open at `http://localhost:3000`

### Production build:
```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## Default Credentials

**Admin:**
- Email: `admin@stock.com`
- Password: `admin123`

**User:**
- Email: `user@stock.com`
- Password: `user123`

## Application Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── api/
│   │   └── axios.js          # Axios configuration with interceptors
│   ├── components/
│   │   ├── Navbar.js         # Navigation component
│   │   ├── Navbar.css
│   │   └── PrivateRoute.js   # Protected route wrapper
│   ├── context/
│   │   └── AuthContext.js    # Authentication context
│   ├── pages/
│   │   ├── Login.js          # Login page
│   │   ├── Register.js       # Registration page
│   │   ├── Dashboard.js      # Dashboard/home page
│   │   ├── Products.js       # Products management page
│   │   ├── Movements.js      # Stock movements page
│   │   ├── Reports.js        # Reports download page
│   │   └── *.css             # Page-specific styles
│   ├── App.js                # Main app component with routing
│   ├── App.css
│   ├── index.js              # App entry point
│   └── index.css             # Global styles
├── package.json
└── README.md
```

## Pages

### Login (`/login`)
- Email and password authentication
- Redirects to dashboard on success
- Client-side email validation

### Register (`/register`)
- New user registration
- Password confirmation
- Client-side validation (name length, email format, password strength)
- Admin users can create new users with role selection

### Dashboard (`/dashboard`)
- Welcome page with user information
- Quick access cards to main features
- Role-based information display

### Products (`/products`)
- List all products with pagination
- Search by name or SKU
- **Admin only:** Create, edit, and delete products
- **All users:** View product list

### Movements (`/movements`)
- List all stock movements (Admin sees all, User sees own)
- Create new stock IN/OUT movements
- Filter by product, type, date range
- **Admin only:** Delete movements
- Movement type badges (IN/OUT)

### Reports (`/reports`)
- Generate daily reports for a specific date
- Generate monthly reports for a specific month
- Download reports in CSV or PDF format
- Date/month picker with default values

## Features

### Authentication
- JWT token stored in localStorage
- Automatic token refresh on page reload
- Protected routes redirect to login if not authenticated
- Automatic logout on 401 errors

### Validation
- Email format validation
- Password strength requirements (min 6 characters)
- Required field validation
- Number/price validation
- Date validation

### Responsive Design
- Mobile-friendly layout
- Responsive navigation
- Responsive tables with horizontal scroll on small screens
- Adaptive grid layouts

## API Integration

The frontend communicates with the backend API using Axios. All API calls include:
- JWT token in Authorization header (for authenticated requests)
- Error handling with user-friendly messages
- Automatic redirect to login on 401 errors

## Troubleshooting

1. **API connection error**: Ensure the backend is running on port 3001
2. **Login fails**: Check backend logs and verify database is set up
3. **CORS errors**: Ensure backend CORS is configured correctly
4. **Page not loading**: Check browser console for errors
5. **Build fails**: Run `npm install` again and check Node.js version

## Development Notes

- Uses React Router v6 for routing
- Context API for state management (authentication)
- Axios for HTTP requests
- CSS modules for styling (no external CSS framework)
- Environment variables for configuration
