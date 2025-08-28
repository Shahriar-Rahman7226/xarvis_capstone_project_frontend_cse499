import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "leaflet/dist/leaflet.css";

import SignIn from "./pages/signin";
import SignUp from "./pages/signup";
import Device from "./pages/device";
import HomePage from "./pages/homepage";
import LocateMyDevice from "./pages/locatemydevice";
import ActivityLog from "./pages/activitylog";
import Support from "./pages/support";
import Account_Device from "./pages/account&device";
import EditDevice from "./pages/edit_device";
import EditProfile from "./pages/edit_profile";
import About from "./pages/about";      
import Contact from "./pages/contact";   

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Redirect / to /signin */}
        <Route path="/" element={<Navigate to="/signin" />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/device" element={<Device />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/locatemydevice" element={<LocateMyDevice />} />
        <Route path="/activitylog" element={<ActivityLog />} />
        <Route path="/account&device" element={<Account_Device />} />
        <Route path="/support" element={<Support />} />
        <Route path="/edit_device" element={<EditDevice />} />
        <Route path="/edit_profile" element={<EditProfile />} />
        <Route path="/about" element={<About />} />       
        <Route path="/contact" element={<Contact />} />   
      </Routes>
    </Router>
  );
};

export default App;
