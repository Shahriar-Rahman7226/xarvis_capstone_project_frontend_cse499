/* activitylog.jsx */
import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../component/navbar";
import Footer from "../component/footer";
import "../assets/css/activitylog.css";

import { FaArrowLeft } from "react-icons/fa";

const ActivityLog = () => {
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };

  return (
    <>
      <Navbar />

      <div className="activity-log-wrapper">
        <div className="activity-log-inner">
          {/* Back Button Wrapper */}
          <div className="back-btn-wrapper">
            <button className="back-btn" onClick={goBack}>
              <FaArrowLeft className="icon" /> Back
            </button>
          </div>

          {/* Heading */}
          <h1 className="activity-log-heading">Activity Log</h1>

          {/* Message */}
          <p className="no-activity-message">
            There are no activity logs available at this moment.
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default ActivityLog;
