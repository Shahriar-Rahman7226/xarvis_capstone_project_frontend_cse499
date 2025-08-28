/* locatemydevice.jsx */
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import Navbar from "../component/navbar";
import Footer from "../component/footer";
import "../assets/css/locatemydevice.css";

import {
  FaLocationArrow,
  FaToggleOn,
  FaSyncAlt,
  FaArrowLeft
} from "react-icons/fa";

const RecenterMap = ({ position }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(position, map.getZoom(), { animate: true });
  }, [position, map]);
  return null;
};

const LocateMyDevice = () => {
  const navigate = useNavigate();
  const [position, setPosition] = useState([23.8103, 90.4125]); // Default to Dhaka
  const [offline, setOffline] = useState(false);

  const fetchLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setPosition([lat, lng]);
      },
      (err) => {
        console.error("Geolocation error:", err);
      },
      { enableHighAccuracy: true }
    );
  };

  useEffect(() => {
    fetchLocation();
  }, []);

  const toggleOffline = () => setOffline((prev) => !prev);
  const goBack = () => navigate(-1);

  return (
    <>
      <Navbar />

      <div className="locate-container">
        {/* Back button */}
        <div className="back-btn-wrapper">
          <button className="back-btn" onClick={goBack}>
            <FaArrowLeft className="icon" /> Back
          </button>
        </div>

        {/* Map */}
        <div className="map-wrapper">
          <MapContainer
            center={position}
            zoom={15}
            scrollWheelZoom={false}
            style={{ height: "400px", width: "100%" }}
          >
            <TileLayer
              attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={position}>
              <Popup>Your current location</Popup>
            </Marker>

            {/* Recenter on location update */}
            <RecenterMap position={position} />
          </MapContainer>
        </div>

        {/* Action buttons */}
        <div className="button-group-row">
          <button className="action-btn">
            <FaLocationArrow className="icon" /> Direction
          </button>
          <button
            className={`action-btn ${offline ? "offline" : ""}`}
            onClick={toggleOffline}
          >
            <FaToggleOn className="icon" /> Switch Offline
          </button>
          <button className="action-btn" onClick={fetchLocation}>
            <FaSyncAlt className="icon" /> Refresh Location
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default LocateMyDevice;
