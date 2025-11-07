import React, { useState } from 'react';
import { NavLink   , useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';
import div from "../assets/div.png"
const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  console.log({isAuthenticated})

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActiveLink    = (path) => {
    return location.pathname === path ? 'nav-Link    active' : 'nav-Link   ';
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <NavLink style={{ textDecoration: 'none' }} to="/" className="nav-logo" onClick={closeMenu}>
          <img src={div} width={35}/> Argo
        </NavLink>
        
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <NavLink  style={{ textDecoration: 'none' }}     
            to="/" 
            className={isActiveLink   ('/')}
            onClick={closeMenu}
          >
            Home
          </NavLink>
          
          {isAuthenticated ? (
            <>
              <NavLink  style={{ textDecoration: 'none', color:"black" }}     
                to="/my-bookings" 
                className={isActiveLink   ('/my-bookings')}
                onClick={closeMenu}
                
              >
               My Bookings
              </NavLink>
              <NavLink  style={{ textDecoration: 'none' }}     
                to="/profile" 
                className={isActiveLink   ('/profile')}
                onClick={closeMenu}
              >
                Profile
              </NavLink>
              
              {user?.role === 'admin' && (
                <NavLink  style={{ textDecoration: 'none' }}     
                  to="/admin" 
                  className={isActiveLink   ('/admin')}
                  onClick={closeMenu}
                >
                  Admin Panel
                </NavLink>
              )}
              
              <div className="nav-user">
                <span>Hello, {user.name}</span>
                <button onClick={handleLogout} className="logout-btn">
                  Logout
                </button>
              </div>
            </>
          ) : (
            <div className="nav-auth">
              <NavLink  style={{ textDecoration: 'none' }}     
                to="/login" 
                className="nav-Link   "
                onClick={closeMenu}
              >
                Login
              </NavLink>
              <NavLink  style={{ textDecoration: 'none' }}     
                to="/register" 
                className="nav-Link    register"
                onClick={closeMenu}
              >
                Register
              </NavLink>
            </div>
          )}
        </div>

        <button className="nav-toggle" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;







