import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span>नगर समस्या</span>
          <span style={{ fontSize: '0.9rem', marginLeft: '0.5rem', opacity: 0.7 }}>Civic Issues</span>
        </Link>
        <ul className="navbar-menu">
          <li>
            <Link
              to="/"
              className={location.pathname === '/' ? 'active' : ''}
            >
              होम / Home
            </Link>
          </li>
          <li>
            <Link
              to="/issues"
              className={location.pathname === '/issues' ? 'active' : ''}
            >
              समस्याएं / Issues
            </Link>
          </li>
          <li>
            <Link
              to="/issues/new"
              className={location.pathname === '/issues/new' ? 'active' : ''}
            >
              रिपोर्ट / Report
            </Link>
          </li>
          <li>
            <Link
              to="/dashboard"
              className={location.pathname === '/dashboard' ? 'active' : ''}
            >
              डैशबोर्ड / Dashboard
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
