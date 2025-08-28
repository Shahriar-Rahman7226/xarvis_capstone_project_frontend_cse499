/* edit_profile.jsx */
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../assets/css/device.css";
import { FaArrowLeft, FaEdit, FaLock } from "react-icons/fa";

const API_BASE = "http://127.0.0.1:8000/users/admin-dashboard/";

const EditProfile = () => {
  const navigate = useNavigate();
  const { id } = useParams(); 

  const [profile, setProfile] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
  });

  const [initialProfile, setInitialProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [editing, setEditing] = useState({
    first_name: false,
    last_name: false,
    email: false,
    phone_number: false,
  });

  const fieldMap = useMemo(
    () => ({
      first_name: "first_name",
      last_name: "last_name",
      email: "email",
      phone_number: "phone_number",
    }),
    []
  );

  // Load user by id
  useEffect(() => {
    if (!id) {
      setErrorMsg("");
      setLoading(false);
      return;
    }

    const fetchProfile = async () => {
      setLoading(true);
      setErrorMsg("");
      try {
        const token = localStorage.getItem("accessToken");
        const res = await fetch(`${API_BASE}${id}/`, {
          method: "GET",
          headers: {
            Accept: "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          credentials: "include",
        });

        let data = null;
        try {
          data = await res.json();
        } catch {}

        if (!res.ok) {
          const msg =
            (data && (data.detail || JSON.stringify(data))) ||
            `Failed to load user ${id}`;
          throw new Error(msg);
        }

        const normalized = {
          first_name: data?.first_name ?? "",
          last_name: data?.last_name ?? "",
          email: data?.email ?? "",
          phone_number: data?.phone_number ?? "",
        };

        setProfile(normalized);
        setInitialProfile(normalized);
      } catch (err) {
        setErrorMsg(err.message || "Could not load profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((p) => ({ ...p, [name]: value }));
    setErrorMsg("");
    setSuccessMsg("");
  };

  const toggleEdit = (field) => {
    setEditing((prev) => ({ ...prev, [field]: !prev[field] }));
    setErrorMsg("");
    setSuccessMsg("");
  };

  const validate = () => {
    if (editing.email && profile.email) {
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email);
      if (!ok) return "Enter a valid email address.";
    }
    if (editing.phone_number && profile.phone_number) {
      const cleaned = profile.phone_number.replace(/[\s-]/g, "");
      const ok = /^\+?[0-9]{7,15}$/.test(cleaned);
      if (!ok)
        return "Enter a valid phone number (7–15 digits, optional +).";
    }
    if (editing.first_name && !profile.first_name.trim()) {
      return "First name is required.";
    }
    if (editing.last_name && !profile.last_name.trim()) {
      return "Last name is required.";
    }
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!initialProfile) return;

    const payload = {};
    for (const [key, isEditing] of Object.entries(editing)) {
      if (!isEditing) continue;
      if (initialProfile[key] !== profile[key]) {
        payload[fieldMap[key]] = profile[key] || null;
      }
    }

    if (Object.keys(payload).length === 0) {
      setErrorMsg("No fields enabled for editing or no changes made.");
      return;
    }

    const v = validate();
    if (v) {
      setErrorMsg(v);
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const token = localStorage.getItem("accessToken");
      const res = await fetch(`${API_BASE}${id}/`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      let data = null;
      try {
        data = await res.json();
      } catch {
        // response
      }

      if (!res.ok) {
        let msg = "Failed to update profile.";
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
        setErrorMsg(msg);
        setIsSubmitting(false);
        return;
      }

      const updated = {
        first_name: data?.first_name ?? profile.first_name,
        last_name: data?.last_name ?? profile.last_name,
        email: data?.email ?? profile.email,
        phone_number: data?.phone_number ?? profile.phone_number,
      };
      setProfile(updated);
      setInitialProfile(updated);
      setSuccessMsg("Profile updated successfully.");

      // relock
      setEditing({
        first_name: false,
        last_name: false,
        email: false,
        phone_number: false,
      });
    } catch (err) {
      setErrorMsg("Network error. Ensure the API is running and CORS is configured.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="device-container">
        <div className="back-btn-wrapper">
          <button type="button" className="back-btn" onClick={() => navigate(-1)}>
            <FaArrowLeft className="icon" /> Back
          </button>
        </div>
        <h2>Edit Profile</h2>
        <p>Loading…</p>
      </div>
    );
  }

  return (
    <div className="device-container">
      <div className="back-btn-wrapper">
        <button type="button" className="back-btn" onClick={() => navigate(-1)}>
          <FaArrowLeft className="icon" /> Back
        </button>
      </div>

      <h2>Edit Profile (ID: {id})</h2>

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
        {/* First name */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 8 }}>
          <input
            type="text"
            name="first_name"
            placeholder="First name"
            value={profile.first_name}
            onChange={handleChange}
            required
            disabled={!editing.first_name}
          />
          <button
            type="button"
            className={`inline-edit-btn ${editing.first_name ? "lock-mode" : ""}`}
            onClick={() => toggleEdit("first_name")}
          >
            {editing.first_name ? <><FaLock /> Lock</> : <><FaEdit /> Edit</>}
          </button>
        </div>

        {/* Last name */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 8 }}>
          <input
            type="text"
            name="last_name"
            placeholder="Last name"
            value={profile.last_name}
            onChange={handleChange}
            required
            disabled={!editing.last_name}
          />
          <button
            type="button"
            className={`inline-edit-btn ${editing.last_name ? "lock-mode" : ""}`}
            onClick={() => toggleEdit("last_name")}
          >
            {editing.last_name ? <><FaLock /> Lock</> : <><FaEdit /> Edit</>}
          </button>
        </div>

        {/* Email */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 8 }}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={profile.email}
            onChange={handleChange}
            required
            disabled={!editing.email}
            autoComplete="email"
          />
          <button
            type="button"
            className={`inline-edit-btn ${editing.email ? "lock-mode" : ""}`}
            onClick={() => toggleEdit("email")}
          >
            {editing.email ? <><FaLock /> Lock</> : <><FaEdit /> Edit</>}
          </button>
        </div>

        {/* Phone number */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 8 }}>
          <input
            type="tel"
            name="phone_number"
            placeholder="Phone number"
            value={profile.phone_number}
            onChange={handleChange}
            required
            disabled={!editing.phone_number}
            inputMode="tel"
            autoComplete="tel"
          />
          <button
            type="button"
            className={`inline-edit-btn ${editing.phone_number ? "lock-mode" : ""}`}
            onClick={() => toggleEdit("phone_number")}
          >
            {editing.phone_number ? <><FaLock /> Lock</> : <><FaEdit /> Edit</>}
          </button>
        </div>

        <button type="submit" className="submit-btn" disabled={isSubmitting}>
          {isSubmitting ? "Saving…" : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default EditProfile;
