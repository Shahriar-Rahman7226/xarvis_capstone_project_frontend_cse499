/* homepage.jsx */
import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../component/navbar"; 
import Footer from "../component/footer";  
import "../assets/css/homepage.css";
import bannerImage from "../assets/images/banner.jpg";

const HomePage = () => {
    const navigate = useNavigate();
  return (
    <>
      <Navbar />
      <div className="home">
        {/* Banner Section */}
        <div className="banner">
          <img src={bannerImage} alt="Xarvis Banner" />

          {/* Text Overlay */}
          <div className="banner-text">
            <h1>Welcome to Xarvis</h1>
            <p>A trusted mobile application.</p>
          </div>
        </div>

        {/* Features Section */}
        <section className="features">
          <h2>Device Recovery Tools</h2>
          <div className="button-group">
            <button className="feature-btn" onClick={() => navigate("/locatemydevice")}>Locate My Device</button>
            <button className="feature-btn" onClick={() => navigate("/activitylog")}>Activity Logs</button>
            <button className="feature-btn" onClick={() => navigate("/account&device")}>Account & Device</button>
            <button className="feature-btn" onClick={() => navigate("/support")}>Support</button>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default HomePage;
