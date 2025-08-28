/* signin.jsx */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/signin.css";

const API_URL = "http://127.0.0.1:8000/authentication/login/";

const SignIn = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    phone_number: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          phone_number: formData.phone_number,
          password: formData.password,
        }),
      });

      let data = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }

      if (!res.ok) {
        let msg = "Invalid phone number or password.";
        if (data && typeof data === "object") {
          if (data.detail) msg = data.detail;
          else {
            const parts = [];
            for (const [k, v] of Object.entries(data)) {
              if (Array.isArray(v)) parts.push(`${k}: ${v.join(", ")}`);
              else if (typeof v === "string") parts.push(`${k}: ${v}`);
            }
            if (parts.length) msg = parts.join(" | ");
          }
        }
        setError(msg);
        setIsSubmitting(false);
        return;
      }

      if (data && typeof data === "object") {
        const access =
          data.access || data.token || data.jwt || data.access_token;
        const refresh = data.refresh || data.refresh_token;

        if (access) localStorage.setItem("accessToken", access);
        if (refresh) localStorage.setItem("refreshToken", refresh);
        if (data.user) localStorage.setItem("user", JSON.stringify(data.user));
      }

      navigate("/home");
    } catch (err) {
      setError(
        "Network error. Ensure the API server is running and CORS is configured."
      );
      setIsSubmitting(false);
    }
  };

  return (
    <div className="signin-container">
      <form onSubmit={handleSubmit} className="signin-form">
        <h2>Sign In</h2>

        <input
          type="tel"
          name="phone_number"
          placeholder="Phone Number"
          value={formData.phone_number}
          onChange={handleChange}
          required
          autoComplete="tel"
          inputMode="tel"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          autoComplete="current-password"
        />

        {error && (
          <p className="error-message" role="alert" aria-live="polite">
            {error}
          </p>
        )}

        <button type="submit" className="signin-btn" disabled={isSubmitting}>
          {isSubmitting ? "Signing in..." : "Sign In"}
        </button>

        <div className="form-footer">
          <button
            type="button"
            className="footer-btn"
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </button>
          <button
            type="button"
            className="footer-btn"
            onClick={() => navigate("/forgotpassword")}
          >
            Forgot Password?
          </button>
        </div>
      </form>
    </div>
  );
};

export default SignIn;
