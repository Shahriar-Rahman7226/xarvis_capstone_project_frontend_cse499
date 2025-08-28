/* footer.jsx */
import React from "react";
import "../assets/css/footer.css";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-links">
        <Link to="/terms">Terms of Service</Link>
        <Link to="/license">License</Link>
        <Link to="/faq">Privacy Policy</Link>
      </div>
      <div className="footer-copy">
        © 2025 Xarvis. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
