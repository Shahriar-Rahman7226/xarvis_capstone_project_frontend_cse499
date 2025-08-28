/* about.jsx */
import React from "react";
import Navbar from "../component/navbar";
import Footer from "../component/footer";
import "../assets/css/about.css";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const About = () => {
  const navigate = useNavigate();

  const goHome = () => {
    navigate("/home");
  };

  return (
    <>
      <Navbar />

      <div className="about-wrapper">
        <div className="about-inner">
          {/* Back Button */}
          <div className="back-btn-wrapper">
            <button className="back-btn" onClick={goHome}>
              <FaArrowLeft className="icon" /> Back
            </button>
          </div>

          {/* Heading */}
          <h1 className="about-heading">About Us</h1>

          {/* Intro */}
          <p className="about-intro">
            Welcome to XARVIS! <br></br>
            Our app is designed to keep your device and data safe. XARVIS protects against unauthorized 
            access, captures intruder photos after failed login attempts and helps you track your lost 
            phone through location services. With security and simplicity at its core, XARVIS is your 
            trusted partner in device protection.
          </p>

          {/* Sections */}
          <div className="about-sections">
            <div className="about-section">
              <h2 className="about-section-title">Our Mission</h2>
              <p className="about-section-description">
                To safeguard your devices and data with intelligent security features, 
                from intruder detection to real-time tracking, ensuring peace of mind for every user.
              </p>
            </div>

            <div className="about-section">
              <h2 className="about-section-title">Our Vision</h2>
              <p className="about-section-description">
                To become the most trusted and user-friendly mobile security solution, 
                empowering people worldwide to protect what matters most with simplicity and confidence.
              </p>
            </div>

            <div className="about-section">
              <h2 className="about-section-title">Our Values</h2>
              <p className="about-section-description">
                We prioritize security, ensuring your privacy and data are always protected. <br></br>
                We embrace innovation by continuously improving with cutting-edge technology. <br></br>
                Trust and transparency guide our actions, while a user-centric approach ensures 
                our solutions are simple, accessible and effective for everyone.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default About;
