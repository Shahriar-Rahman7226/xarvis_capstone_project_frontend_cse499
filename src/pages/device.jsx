/* device.jsx */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/device.css";
import { FaArrowLeft } from "react-icons/fa";

const API_URL = "http://127.0.0.1:8000/device/device/"; 

const Device = () => {
  const navigate = useNavigate();

  const [deviceData, setDeviceData] = useState({
    phone_number: "",
    deviceName: "",
    imei1: "",
    imei2: "",
    deviceType: "",  
    osVersion: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const deviceOptions = [
    { value: "ANDROID", label: "Android" },
    // { value: "IOS", label: "iOS" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDeviceData({ ...deviceData, [name]: value });
    setErrorMsg("");
    setSuccessMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setIsSubmitting(true);

    // Convert to Django/DRF payload
    const payload = {
      phone_number: deviceData.phone_number,
      device_name: deviceData.deviceName,
      imei1: deviceData.imei1,
      imei2: deviceData.imei2 || null,
      device_type: deviceData.deviceType,
      os_version: deviceData.osVersion,
    };

    try {
      const access = localStorage.getItem("accessToken");
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          ...(access ? { Authorization: `Bearer ${access}` } : {}),
        },
        body: JSON.stringify(payload),
      });

      let data = null;
      try {
        data = await res.json();
      } catch {
        /* response */
      }

      if (!res.ok) {
        let msg = "Failed to register device.";
        if (data && typeof data === "object") {
          if (data.detail) {
            msg = data.detail;
          } else {
            const parts = [];
            for (const [k, v] of Object.entries(data)) {
              if (Array.isArray(v)) parts.push(`${k}: ${v.join(", ")}`);
              else if (typeof v === "string") parts.push(`${k}: ${v}`);
            }
            if (parts.length) msg = parts.join(" | ");
          }
        }
        setErrorMsg(msg);
        setIsSubmitting(false);
        return;
      }

      setSuccessMsg("Device added successfully. Returning to the previous page…");
      setIsSubmitting(false);

      setTimeout(() => navigate(-1), 1200);
    } catch (err) {
      setErrorMsg("Network error. Ensure the API is running and CORS is configured.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="device-container">
      {/* Back button */}
      <div className="back-btn-wrapper">
        <button type="button" className="back-btn" onClick={() => navigate(-1)}>
          <FaArrowLeft className="icon" /> Back
        </button>
      </div>

      <h2>Register Your Device</h2>

      {/* Status banners */}
      {successMsg && (
        <p className="success-message" role="status" aria-live="polite">
          {successMsg}
        </p>
      )}
      {errorMsg && (
        <p className="error-message" role="alert" aria-live="assertive">
          {errorMsg}
        </p>
      )}

      <form onSubmit={handleSubmit} className="device-form">
        <input
          type="text"
          name="deviceName"
          placeholder="Device Name"
          value={deviceData.deviceName}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone_number"
          placeholder="Phone Number"
          value={deviceData.phone_number}
          onChange={handleChange}
          required
          autoComplete="tel"
          inputMode="tel"
        />

        <input
          type="text"
          name="imei1"
          placeholder="IMEI 1"
          value={deviceData.imei1}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="imei2"
          placeholder="IMEI 2 (optional)"
          value={deviceData.imei2}
          onChange={handleChange}
        />

        <select
          name="deviceType"
          value={deviceData.deviceType}
          onChange={handleChange}
          required
        >
          <option value="">Select Device Type</option>
          {deviceOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <input
          type="text"
          name="osVersion"
          placeholder="OS Version (e.g., Android 14 / iOS 17)"
          value={deviceData.osVersion}
          onChange={handleChange}
          required
        />

        <button type="submit" className="submit-btn" disabled={isSubmitting}>
          {isSubmitting ? "Submitting…" : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default Device;
