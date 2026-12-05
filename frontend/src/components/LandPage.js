import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./LandPage.css";

export default function LandPage() {
  const farmerId = new URLSearchParams(window.location.search).get("farmerId");
  const navigate = useNavigate();

  const emptyForm = {
    surveyNumber: "",
    landSize: "",
    landType: "",
    soilType: "",
    irrigation: "",
    solarPower: "",
    borewell: "",
    month: "",
    season: "",
    crop: ""
  };

  const [form, setForm] = useState(emptyForm);
  const [lands, setLands] = useState([]);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  /* 🌾 MONTH → SEASON + CROP */
  const monthData = {
    January: { season: "Rabi", crop: "Wheat" },
    February: { season: "Rabi", crop: "Wheat" },
    March: { season: "Zaid", crop: "Maize" },
    April: { season: "Zaid", crop: "Maize" },
    May: { season: "Zaid", crop: "Vegetables" },
    June: { season: "Kharif", crop: "Paddy" },
    July: { season: "Kharif", crop: "Paddy" },
    August: { season: "Kharif", crop: "Sugarcane" },
    September: { season: "Kharif", crop: "Sugarcane" },
    October: { season: "Rabi", crop: "Ragi" },
    November: { season: "Rabi", crop: "Ragi" },
    December: { season: "Rabi", crop: "Wheat" }
  };

  const loadLand = useCallback(async () => {
    if (!farmerId) return;
    const res = await axios.get(
      `http://localhost:5000/api/land/${farmerId}`
    );
    setLands(res.data || []);
  }, [farmerId]);

  useEffect(() => {
    loadLand();
  }, [loadLand]);

  /* 📄 SURVEY AUTO-FILL */
  const handleSurveyChange = (value) => {
    setForm({
      ...form,
      surveyNumber: value,
      landSize: value.startsWith("RTC") ? "2.5 Acres" : form.landSize,
      landType: value.startsWith("RTC") ? "Wet Land" : form.landType
    });
  };

  /* 📅 MONTH CHANGE */
  const handleMonthChange = (value) => {
    const data = monthData[value] || {};
    setForm({
      ...form,
      month: value,
      season: data.season || "",
      crop: data.crop || ""
    });
  };

  /* ✅ VALIDATION */
  const validate = () => {
    if (
      !form.surveyNumber ||
      !form.landSize ||
      !form.landType ||
      !form.soilType ||
      !form.irrigation
    ) {
      setError("⚠️ ದಯವಿಟ್ಟು ಎಲ್ಲಾ ಅಗತ್ಯ ಮಾಹಿತಿಯನ್ನು ನಮೂದಿಸಿ");
      return false;
    }
    setError("");
    return true;
  };

  /* 💾 SAVE / UPDATE */
  const saveLand = async () => {
    if (!validate()) return;

    if (editId) {
      await axios.put(
        `http://localhost:5000/api/land/update/${editId}`,
        form
      );
    } else {
      await axios.post(
        "http://localhost:5000/api/land/add",
        { farmerId, ...form }
      );
    }

    setForm(emptyForm);
    setEditId(null);
    loadLand();
  };

  /* ✏️ EDIT */
  const editLand = (land) => {
    setForm(land);
    setEditId(land._id);
  };

  /* 🗑 DELETE */
  const deleteLand = async (id) => {
    if (window.confirm("Delete this land?")) {
      await axios.delete(
        `http://localhost:5000/api/land/delete/${id}`
      );
      loadLand();
    }
  };

  return (
    <div className="land-page">
      <h2>🌾 Land Details / ಭೂಮಿ ವಿವರಗಳು</h2>
      <p><b>Farmer ID:</b> {farmerId}</p>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="land-form">
        <input
          placeholder="Survey Number / ಸರ್ವೇ ಸಂಖ್ಯೆ"
          value={form.surveyNumber}
          onChange={e => handleSurveyChange(e.target.value)}
        />

        <input
          placeholder="Land Size / ವಿಸ್ತೀರ್ಣ"
          value={form.landSize}
          onChange={e => setForm({ ...form, landSize: e.target.value })}
        />

        <select
          value={form.landType}
          onChange={e => setForm({ ...form, landType: e.target.value })}
        >
          <option value="">Land Type / ಭೂಮಿ ಪ್ರಕಾರ</option>
          <option>Wet Land</option>
          <option>Dry Land</option>
          <option>Garden Land</option>
          <option>Rainfed Land</option>
          <option>Barren Land</option>
        </select>

        <select
          value={form.soilType}
          onChange={e => setForm({ ...form, soilType: e.target.value })}
        >
          <option value="">Soil Type / ಮಣ್ಣಿನ ಪ್ರಕಾರ</option>
          <option>Red Soil</option>
          <option>Black Soil</option>
          <option>Alluvial Soil</option>
          <option>Clay Soil</option>
          <option>Sandy Soil</option>
        </select>

        <select
          value={form.irrigation}
          onChange={e => setForm({ ...form, irrigation: e.target.value })}
        >
          <option value="">Irrigation / ನೀರಾವರಿ</option>
          <option>Yes</option>
          <option>No</option>
        </select>

        <select
          value={form.solarPower}
          onChange={e => setForm({ ...form, solarPower: e.target.value })}
        >
          <option value="">Solar Power / ಸೌರ</option>
          <option>Yes</option>
          <option>No</option>
        </select>

        <select
          value={form.borewell}
          onChange={e => setForm({ ...form, borewell: e.target.value })}
        >
          <option value="">Borewell / ಬೋರ್ ವೆಲ್</option>
          <option>Yes</option>
          <option>No</option>
        </select>

        <select
          value={form.month}
          onChange={e => handleMonthChange(e.target.value)}
        >
          <option value="">Month / ತಿಂಗಳು</option>
          {Object.keys(monthData).map(m => (
            <option key={m}>{m}</option>
          ))}
        </select>

        <input placeholder="Season / ಹಂಗಾಮು" value={form.season} readOnly />
        <input placeholder="Crop / ಬೆಳೆ" value={form.crop} readOnly />

        <button onClick={saveLand}>
          {editId ? "Update Land" : "Save Land"}
        </button>
      </div>

      {/* 📊 TABLE */}
      <table className="land-table">
        <thead>
          <tr>
            <th>Survey</th>
            <th>Size</th>
            <th>Type</th>
            <th>Soil</th>
            <th>Irrigation</th>
            <th>Solar</th>
            <th>Borewell</th>
            <th>Crop</th>
            <th>Season</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {lands.map(l => (
            <tr key={l._id}>
              <td>{l.surveyNumber}</td>
              <td>{l.landSize}</td>
              <td>{l.landType}</td>
              <td>{l.soilType}</td>
              <td>{l.irrigation}</td>
              <td>{l.solarPower}</td>
              <td>{l.borewell}</td>
              <td>{l.crop}</td>
              <td>{l.season}</td>
              <td>
                <button onClick={() => editLand(l)}>✏️</button>
                <button onClick={() => deleteLand(l._id)}>🗑</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        style={{ marginTop: "20px" }}
        onClick={() => navigate("/animal?farmerId=" + farmerId)}
      >
        Next: Add Animals →
      </button>
    </div>
  );
}
