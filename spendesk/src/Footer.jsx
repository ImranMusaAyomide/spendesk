import React from "react";
import "./Footer.css";
import logo from "./assets/logofoot.svg"; // replace with your logo name
import icon2 from "./assets/icon2.svg";
import icon1 from "./assets/icon1.svg";
import icon3 from "./assets/icon3.svg";
import icon4 from "./assets/icon4.svg";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <ul className="footer-links">
          <li>Benefits</li>
          <li>Testimonial</li>
          <li>Pricing</li>
          <li>FAQs</li>
        </ul>
        <p className="footer-email">hello@spendesk.com</p>
      </div>

      <div className="footer-main">
        <div className="footer-logo-section">
          <img src={logo} alt="Spendesk Logo" className="footer-logo" />
          <p className="footer-desc">
            Simplify customer relationships and scale your business spendesk
          </p>

          <div className="footer-icons">
            <img src={icon1} alt="icon1" />
            <img src={icon2} alt="icon2" />
            <img src={icon3} alt="icon3" />
            <img src={icon4} alt="icon4" />
          </div>

          <p className="footer-copy">© 2025 All rights reserved.</p>
        </div>

        <div className="footer-columns">
          <div>
            <h4>Company</h4>
            <ul>
              <li>Why Spendesk</li>
              <li>Our Story</li>
              <li>Careers</li>
              <li>Teams Of Services</li>
            </ul>
          </div>

          <div>
            <h4>Product</h4>
            <ul>
              <li>How It Works</li>
              <li>Pricing</li>
              <li>Spending Use Cases</li>
              <li>Xero Integration</li>
              <li>Slack Integration</li>
              <li>SAML SSO</li>
            </ul>
          </div>

          <div>
            <h4>Resources</h4>
            <ul>
              <li>How It Works</li>
              <li>Pricing</li>
              <li>Spending Use Cases</li>
              <li>Xero Integration</li>
              <li>Slack Integration</li>
              <li>SAML SSO</li>
            </ul>
          </div>

          <div>
            <h4>Contacts</h4>
            <ul>
              <li>Login</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
