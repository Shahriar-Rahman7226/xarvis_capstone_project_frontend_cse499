/* account&device.jsx */
import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../component/navbar";
import Footer from "../component/footer";
import { FaArrowLeft, FaUserEdit, FaMobileAlt, FaRegEdit } from "react-icons/fa";
import "../assets/css/account&device.css";

const ManageOptions = () => {
  const navigate = useNavigate();
  const goBack = () => navigate(-1);

  return (
    <>
      <Navbar />

      <div className="activity-log-wrapper">
        <div className="activity-log-inner">
          {/* Back Button */}
          <div className="back-btn-wrapper">
            <button className="back-btn" onClick={goBack}>
              <FaArrowLeft className="icon" /> Back
            </button>
          </div>

          {/* Heading */}
          <h1 className="activity-log-heading">Manage Account & Devices</h1>

          {/* Options */}
          <div
            className="button-group-row"
            style={{ marginTop: "1.25rem", justifyContent: "center" }}
          >
            <button
              className="action-btn"
              onClick={() => navigate("/edit_profile")}
            >
              <FaUserEdit className="icon" />
              Edit Profile
            </button>

            <button
              className="action-btn"
              onClick={() => navigate("/device")}
            >
              <FaMobileAlt className="icon" />
              Add Device
            </button>

             <button
              className="action-btn"
              onClick={() => navigate("/edit_device")}
            >
              <FaRegEdit className="icon" />
              Edit Device
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default ManageOptions;
