import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const { user, isAdmin } = useContext(AuthContext);

  return (
    <div className="dashboard">
      <h1>Welcome, {user?.name}!</h1>
      <p className="dashboard-subtitle">
        You are logged in as <strong>{user?.role}</strong>
      </p>

      <div className="dashboard-cards">
        <Link to="/products" className="dashboard-card">
          <div className="card-icon">📦</div>
          <h3>Products</h3>
          <p>Manage your product inventory</p>
          {isAdmin() && <span className="card-badge">Admin Only</span>}
        </Link>

        <Link to="/movements" className="dashboard-card">
          <div className="card-icon">📊</div>
          <h3>Stock Movements</h3>
          <p>Track stock IN and OUT movements</p>
        </Link>

        <Link to="/reports" className="dashboard-card">
          <div className="card-icon">📈</div>
          <h3>Reports</h3>
          <p>Generate daily and monthly reports</p>
        </Link>
      </div>

      <div className="dashboard-info">
        <h2>Quick Actions</h2>
        <ul>
          <li>View and manage products from the Products page</li>
          <li>Create stock movements (IN/OUT) from the Movements page</li>
          <li>Generate and download reports (CSV/PDF) from the Reports page</li>
          {isAdmin() && (
            <>
              <li>As an Admin, you can create, update, and delete products</li>
              <li>As an Admin, you can view all stock movements</li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
