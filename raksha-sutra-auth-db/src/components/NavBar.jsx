import React from 'react';
import { NavLink } from 'react-router-dom';
import './NavBar.css';

const NavBar = ({ title = 'Authority Dashboard' }) => {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <div className="brand" title="Home">
          <NavLink to="/" className="brand-link">
            <span className="brand-dot" />
            <span className="brand-text">{title}</span>
          </NavLink>
        </div>
        <nav className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Home
          </NavLink>
          <NavLink
            to="/ids"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Decentralised IDs
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
