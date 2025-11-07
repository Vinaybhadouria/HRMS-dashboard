import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
        
          <div className="footer-section">
            <h3 className="footer-title">Company</h3>
            <ul className="footer-links">
              <li>
                <a href="/about" className="footer-link">
                  <span className="footer-icon"></span>
                  About Us
                </a>
              </li>
              <li>
                <a href="/careers" className="footer-link">
                  <span className="footer-icon"></span>
                  Careers
                </a>
              </li>
              <li>
                <a href="/contact" className="footer-link">
                  <span className="footer-icon"></span>
                  Contact
                </a>
              </li>
            </ul>
          </div>

        
          <div className="footer-section">
            <h3 className="footer-title">Resources</h3>
            <ul className="footer-links">
              <li>
                <a href="/help" className="footer-link">
                  <span className="footer-icon"></span>
                  Help Center
                </a>
              </li>
              <li>
                <a href="/safety" className="footer-link">
                  <span className="footer-icon"></span>
                  Safety
                </a>
              </li>
              <li>
                <a href="/guidelines" className="footer-link">
                  <span className="footer-icon"></span>
                  Guidelines
                </a>
              </li>
            </ul>
          </div>

          
          <div className="footer-section">
            <h3 className="footer-title">Legal</h3>
            <ul className="footer-links">
              <li>
                <a href="/privacy" className="footer-link">
                  <span className="footer-icon"></span>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="footer-link">
                  <span className="footer-icon"></span>
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          
          <div className="footer-section brand-section">
            <div className="brand-logo">
              <span className="logo-icon">✈️</span>
              <span className="brand-name">TravelPro</span>
            </div>
            <p className="brand-tagline">
              Your trusted travel companion for seamless journeys and unforgettable experiences.
            </p>

          </div>
        </div>

    
        <div className="footer-bottom">
          <div className="footer-divider"></div>
          <div className="copyright-section">
            <p className="copyright">
              © 2024 TravelPro. All rights reserved.
            </p>
            <div className="footer-bottom-links">
              <a href="/privacy" className="bottom-link">Privacy</a>
              <span className="link-separator">•</span>
              <a href="/terms" className="bottom-link">Terms</a>
              <span className="link-separator">•</span>
              <a href="/sitemap" className="bottom-link">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;