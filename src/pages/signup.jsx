/* signup.jsx */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/signup.css";

const API_URL = "http://127.0.0.1:8000/users/create-user/";

const SignupPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    password: "",
    confirm_password: "",
  });

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { password, confirm_password, ...userData } = formData;

    if (password !== confirm_password) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ ...userData, password }),
      });

      let data = null;
      try {
        data = await res.json();
      } catch (err) {
        // response 
      }

      if (!res.ok) {
        let msg = "Sign up failed. Please check your details.";
        if (data && typeof data === "object") {
          const parts = [];
          for (const [key, val] of Object.entries(data)) {
            if (Array.isArray(val)) parts.push(`${key}: ${val.join(", ")}`);
            else if (typeof val === "string") parts.push(`${key}: ${val}`);
          }
          if (parts.length) msg = parts.join(" | ");
        }
        setError(msg);
        setIsSubmitting(false);
        return;
      }
      navigate("/signin");
    } catch (err) {
      setError("Network error. Make sure the server is running and CORS is enabled.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="signup-container">
      <h2>Create Account</h2>
      <form className="signup-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <input
            type="text"
            name="first_name"
            placeholder="First Name"
            value={formData.first_name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="last_name"
            placeholder="Last Name"
            value={formData.last_name}
            onChange={handleChange}
            required
          />
        </div>

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone_number"
          placeholder="Phone Number"
          value={formData.phone_number}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="confirm_password"
          placeholder="Confirm Password"
          value={formData.confirm_password}
          onChange={handleChange}
          required
        />

        {error && (
          <p className="error-message" aria-live="polite">
            {error}
          </p>
        )}

        <button type="submit" className="signup-btn" disabled={isSubmitting}>
          {isSubmitting ? "Signing up..." : "Sign Up"}
        </button>

        {/* Bottom link to Sign In */}
        <div className="form-footer">
          <span>Already have an account?</span>
          <button
            type="button"
            className="footer-btn"
            onClick={() => navigate("/signin")}
          >
            Log in
          </button>
        </div>
      </form>
    </div>
  );
};

export default SignupPage;
