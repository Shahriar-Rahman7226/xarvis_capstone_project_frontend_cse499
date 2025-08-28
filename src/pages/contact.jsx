/* contact.jsx */
import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../component/navbar";
import Footer from "../component/footer";
import "../assets/css/contact.css";

import { FaArrowLeft } from "react-icons/fa";

const Contact = () => {
  const navigate = useNavigate();

   const goHome = () => {
    navigate("/home");
  };

  return (
    <>
      <Navbar />

      <div className="contact-wrapper">
        <div className="contact-inner">
          {/* Back Button */}
          <div className="back-btn-wrapper">
            <button className="back-btn" onClick={goHome}>
              <FaArrowLeft className="icon" /> Back
            </button>
          </div>

          {/* Heading */}
          <h1 className="contact-heading">Contact Us</h1>

          {/* Intro */}
          <p className="contact-intro">
            Have questions or need help? Our team is here for you! 
            Reach out anytime using the options below, and we’ll get back to you promptly.
          </p>

          {/* Contact Sections */}
          <div className="contact-sections">
            <div className="contact-section">
              <h3 className="contact-section-title">Email Support</h3>
              <p className="contact-section-description">
                For general inquiries or technical support, send us an email and
                our support team will respond within 1 hour.
              </p>
              <a
                href=""
                className="contact-section-anchor"
              >
                xarvis.support@gmail.com →
              </a>
            </div>

            <div className="contact-section">
              <h3 className="contact-section-title">Call Us</h3>
              <p className="contact-section-description">
                Prefer to talk directly? Give us a call during our office hours:
                10:00 AM – 10:00 PM (7 days).
              </p>
              <a href="" className="contact-section-anchor">
                +880 1700 000000 →
              </a>
            </div>

            <div className="contact-section">
              <h3 className="contact-section-title">Visit Our Office</h3>
              <p className="contact-section-description">
                We’d love to meet you! Drop by our office during business hours and 
                our team will be happy to assist you.
              </p>
              <a
                href=""
                // target="_blank"
                // rel="noopener noreferrer"
                className="contact-section-anchor"
              >
                123 Saat Mashjid Road, West Dhanmondi, Dhaka 1907, Bangladesh →
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Contact;
