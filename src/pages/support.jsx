/* support.jsx */
import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../component/navbar";
import Footer from "../component/footer";
import "../assets/css/support.css";

import { FaArrowLeft } from "react-icons/fa";

const supportLinks = [
  {
    title: "Find My Device (Google)",
    url: "https://www.google.com/android/find",
    description:
      "Google’s Find My Device helps you locate, lock, or erase your Android device remotely.",
  },
  {
    title: "Apple Find My iPhone",
    url: "https://www.icloud.com/find",
    description:
      "Apple’s Find My iPhone allows you to locate, lock, or erase your iPhone or other Apple devices remotely.",
  },
  {
    title: "Prevention Tips for Phone Security",
    url: "https://www.consumer.ftc.gov/articles/how-protect-your-smartphone",
    description:
      "Tips to secure your smartphone including strong passwords, app permissions, and software updates.",
  },
  {
    title: "Locate Lost Devices via Carrier",
    url: "https://www.att.com/features/familymap/",
    description:
      "Major carriers offer services to help locate lost devices; check with your carrier for options.",
  },
];

const Support = () => {
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };

  return (
    <>
      <Navbar />

      <div className="support-wrapper">
        <div className="support-inner">
          {/* Back Button */}
          <div className="back-btn-wrapper">
            <button className="back-btn" onClick={goBack}>
              <FaArrowLeft className="icon" /> Back
            </button>
          </div>

          {/* Heading */}
          <h1 className="support-heading">Support & Security Resources</h1>

          {/* Intro paragraph */}
          <p className="support-intro">
            Protecting your phone and locating lost devices is essential in today’s connected world.
            Below are trusted resources to help you secure your device and find it if misplaced.
          </p>

          {/* Support Links */}
          <div className="support-links">
            {supportLinks.map(({ title, url, description }) => (
              <div key={title} className="support-link">
                <h3 className="support-link-title">{title}</h3>
                <p className="support-link-description">{description}</p>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="support-link-anchor"
                >
                  Visit Site &rarr;
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Support;
