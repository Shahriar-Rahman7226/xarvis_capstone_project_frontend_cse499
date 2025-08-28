/* edit_device.jsx */
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/device.css";
import { FaArrowLeft, FaEdit, FaLock } from "react-icons/fa";

const API_BASE = "http://127.0.0.1:8000/device/device/";

const EditDevice = () => {
  const navigate = useNavigate();

  const [devices, setDevices] = useState([]);   // list result
  const [selectedId, setSelectedId] = useState(null);

  const [deviceData, setDeviceData] = useState({
    phone_number: "",
    deviceName: "",
    imei1: "",
    imei2: "",
    deviceType: "", 
    osVersion: "",
  });

  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [editing, setEditing] = useState({
    deviceName: false,
    phone_number: false,
    imei1: false,
    imei2: false,
    deviceType: false,
    osVersion: false,
  });

  const deviceOptions = [{ value: "ANDROID", label: "Android" }];
  // { value: "IOS", label: "iOS" },

  const mapFromApi = (d) => ({
    phone_number: d.phone_number ?? "",
    deviceName: d.device_name ?? "",
    imei1: d.imei1 ?? "",
    imei2: d.imei2 ?? "",
    deviceType: d.device_type ?? "",
    osVersion: d.os_version ?? "",
  });

  const fieldMap = useMemo(
    () => ({
      deviceName: "device_name",
      phone_number: "phone_number",
      imei1: "imei1",
      imei2: "imei2",
      deviceType: "device_type",
      osVersion: "os_version",
    }),
    []
  );

  useEffect(() => {
    const fetchDevices = async () => {
      setLoading(true);
      setErrorMsg("");
      try {
        const access = localStorage.getItem("accessToken");
        const res = await fetch(API_BASE, {
          method: "GET",
          headers: {
            Accept: "application/json",
            ...(access ? { Authorization: `Bearer ${access}` } : {}),
          },
        });

        if (!res.ok) {
          const txt = await res.text();
          throw new Error(txt || "Failed to load devices");
        }
        const data = await res.json();

        const items = Array.isArray(data) ? data : Array.isArray(data?.results) ? data.results : [];
        setDevices(items);

        if (items.length === 0) {
          setSelectedId(null);
          setErrorMsg("No devices found. Please add a device first.");
        } else {
          setSelectedId(items[0].id);
          setDeviceData(mapFromApi(items[0]));
        }
      } catch (err) {
        setErrorMsg("");
      } finally {
        setLoading(false);
      }
    };

    fetchDevices();
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    const d = devices.find((x) => String(x.id) === String(selectedId));
    if (d) setDeviceData(mapFromApi(d));
    setEditing({
      deviceName: false,
      phone_number: false,
      imei1: false,
      imei2: false,
      deviceType: false,
      osVersion: false,
    });
    setSuccessMsg("");
    setErrorMsg("");
  }, [selectedId, devices]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDeviceData((prev) => ({ ...prev, [name]: value }));
    setErrorMsg("");
    setSuccessMsg("");
  };

  const toggleEdit = (field) => {
    setEditing((prev) => ({ ...prev, [field]: !prev[field] }));
    setErrorMsg("");
    setSuccessMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedId) {
      setErrorMsg("No device selected to update.");
      return;
    }

    const payload = {};
    Object.entries(editing).forEach(([field, isEditing]) => {
      if (isEditing) payload[fieldMap[field]] = deviceData[field] || null;
    });

    if (Object.keys(payload).length === 0) {
      setErrorMsg("No fields enabled for editing.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const access = localStorage.getItem("accessToken");
      const res = await fetch(`${API_BASE}${selectedId}/`, {
        method: "PATCH",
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
      } catch {}

      if (!res.ok) {
        let msg = "Failed to update device.";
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

      setSuccessMsg("Device updated successfully.");
      setIsSubmitting(false);

      setDevices((prev) =>
        prev.map((d) =>
          String(d.id) === String(selectedId) ? { ...d, ...payload } : d
        )
      );

      setEditing({
        deviceName: false,
        phone_number: false,
        imei1: false,
        imei2: false,
        deviceType: false,
        osVersion: false,
      });
    } catch (err) {
      setErrorMsg("Network error. Ensure the API is running and CORS is configured.");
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
        <h2>Edit Device</h2>
        <p>Loading…</p>
      </div>
    );
  }

  return (
    <div className="device-container">
      {/* Back button */}
      <div className="back-btn-wrapper">
        <button type="button" className="back-btn" onClick={() => navigate(-1)}>
          <FaArrowLeft className="icon" /> Back
        </button>
      </div>

      <h2>Edit Device</h2>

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

      {devices.length > 1 && (
        <div style={{ marginBottom: "0.8rem" }}>
          <select
            value={selectedId || ""}
            onChange={(e) => setSelectedId(e.target.value)}
            className="device-select"
          >
            {devices.map((d) => (
              <option key={d.id} value={d.id}>
                {d.device_name || `Device ${d.id}`} {d.phone_number ? `— ${d.phone_number}` : ""}
              </option>
            ))}
          </select>
        </div>
      )}

      <form onSubmit={handleSubmit} className="device-form">
        {/* Device Name */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: "8px" }}>
          <input
            type="text"
            name="deviceName"
            placeholder="Device Name"
            value={deviceData.deviceName}
            onChange={handleChange}
            required
            disabled={!editing.deviceName}
          />
          <button type="button" className="inline-edit-btn" onClick={() => toggleEdit("deviceName")}>
            {editing.deviceName ? <><FaLock /> Lock</> : <><FaEdit /> Edit</>}
          </button>
        </div>

        {/* Phone Number */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: "8px" }}>
          <input
            type="tel"
            name="phone_number"
            placeholder="Phone Number"
            value={deviceData.phone_number}
            onChange={handleChange}
            required
            autoComplete="tel"
            inputMode="tel"
            disabled={!editing.phone_number}
          />
          <button type="button" className="inline-edit-btn" onClick={() => toggleEdit("phone_number")}>
            {editing.phone_number ? <><FaLock /> Lock</> : <><FaEdit /> Edit</>}
          </button>
        </div>

        {/* IMEI 1 */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: "8px" }}>
          <input
            type="text"
            name="imei1"
            placeholder="IMEI 1"
            value={deviceData.imei1}
            onChange={handleChange}
            required
            disabled={!editing.imei1}
          />
          <button type="button" className="inline-edit-btn" onClick={() => toggleEdit("imei1")}>
            {editing.imei1 ? <><FaLock /> Lock</> : <><FaEdit /> Edit</>}
          </button>
        </div>

        {/* IMEI 2 */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: "8px" }}>
          <input
            type="text"
            name="imei2"
            placeholder="IMEI 2 (optional)"
            value={deviceData.imei2}
            onChange={handleChange}
            disabled={!editing.imei2}
          />
          <button type="button" className="inline-edit-btn" onClick={() => toggleEdit("imei2")}>
            {editing.imei2 ? <><FaLock /> Lock</> : <><FaEdit /> Edit</>}
          </button>
        </div>

        {/* Device Type */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: "8px" }}>
          <select
            name="deviceType"
            value={deviceData.deviceType}
            onChange={handleChange}
            required
            disabled={!editing.deviceType}
          >
            <option value="">Select Device Type</option>
            {deviceOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <button type="button" className="inline-edit-btn" onClick={() => toggleEdit("deviceType")}>
            {editing.deviceType ? <><FaLock /> Lock</> : <><FaEdit /> Edit</>}
          </button>
        </div>

        {/* OS Version - Android for now */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: "8px" }}>
          <input
            type="text"
            name="osVersion"
            placeholder="OS Version (e.g., Android 14 / iOS 17)"
            value={deviceData.osVersion}
            onChange={handleChange}
            required
            disabled={!editing.osVersion}
          />
          <button type="button" className="inline-edit-btn" onClick={() => toggleEdit("osVersion")}>
            {editing.osVersion ? <><FaLock /> Lock</> : <><FaEdit /> Edit</>}
          </button>
        </div>

        <button type="submit" className="submit-btn" disabled={isSubmitting || !selectedId}>
          {isSubmitting ? "Saving…" : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default EditDevice;
