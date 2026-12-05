import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./MachineryPage.css";

export default function MachineryPage() {
  const farmerId =
    new URLSearchParams(window.location.search).get("farmerId") ||
    localStorage.getItem("farmerId");

  const navigate = useNavigate();

  /* ================= MACHINE MASTER ================= */

  const heavyMachinery = [
    { key: "tractor", en: "Tractor", kn: "ಟ್ರಾಕ್ಟರ್", img: "/tractor2.jpg" },
    { key: "harvester", en: "Harvester", kn: "ಹಾರ್ವೆಸ್ಟರ್", img: "/Tractors.avif" },
    { key: "rotavator", en: "Rotavator", kn: "ರೋಟಾವೇಟರ್", img: "/famervehicle.jpg" }
  ];

  const lightMachinery = [
    { key: "plough", en: "Plough", kn: "ನೇಗಿಲು", img: "/vehicle.jpeg" },
    { key: "pump", en: "Water Pump", kn: "ನೀರಿನ ಪಂಪ್", img: "/waterpump.jpeg" },
    { key: "sprayer", en: "Sprayer", kn: "ಸಿಂಪಡಕ", img: "/sprayer.jpeg" },
    { key: "thresher", en: "Thresher", kn: "ಥ್ರೆಶರ್", img: "/famervehicle.jpg" }
  ];

  const otherMachines = [
    { key: "seed_drill", en: "Seed Drill", kn: "ಬಿತ್ತನೆ ಯಂತ್ರ" },
    { key: "cultivator", en: "Cultivator", kn: "ಕಲ್ಟಿವೇಟರ್" },
    { key: "power_tiller", en: "Power Tiller", kn: "ಪವರ್ ಟಿಲ್ಲರ್" },
    { key: "paddy_transplanter", en: "Paddy Transplanter", kn: "ನಾಟಿ ಯಂತ್ರ" },
    { key: "chaff_cutter", en: "Chaff Cutter", kn: "ಮೇವು ಕತ್ತರಿಸುವ ಯಂತ್ರ" },
    { key: "weeder", en: "Weeder", kn: "ಕಳೆ ತೆಗೆಯುವ ಯಂತ್ರ" },
    { key: "reaper", en: "Reaper", kn: "ರೀಪರ್" },
    { key: "disc_harrow", en: "Disc Harrow", kn: "ಡಿಸ್ಕ್ ಹರೋ" },
    { key: "leveler", en: "Land Leveler", kn: "ಭೂಮಿ ಸಮತಟ್ಟುಗೊಳಿಸುವ ಯಂತ್ರ" }
  ];

  /* ================= STATE ================= */

  const [machines, setMachines] = useState({});

  const [otherKey, setOtherKey] = useState("");
  const [otherQty, setOtherQty] = useState(1);
  const [otherType, setOtherType] = useState("Owned");
  const [otherRent, setOtherRent] = useState("");

  /* ================= LOAD ================= */

  const loadMachines = useCallback(async () => {
    const res = await axios.get(
      `http://localhost:5000/api/machinery/${farmerId}`
    );

    const data = {};
    res.data.forEach(m => {
      data[m.machineName] = {
        count: m.count,
        type: m.machineType,
        rent: m.rentPerDay || 0
      };
    });

    setMachines(data);
  }, [farmerId]);

  useEffect(() => {
    loadMachines();
  }, [loadMachines]);

  /* ================= HELPERS ================= */

  const toggleCard = key => {
    setMachines(prev =>
      prev[key]
        ? Object.fromEntries(Object.entries(prev).filter(([k]) => k !== key))
        : { ...prev, [key]: { count: 1, type: "Owned", rent: 0 } }
    );
  };

  const update = (key, field, value) => {
    setMachines({
      ...machines,
      [key]: { ...machines[key], [field]: value }
    });
  };

  const addOtherMachine = () => {
    if (!otherKey) {
      alert("Select machine");
      return;
    }

    setMachines(prev => ({
      ...prev,
      [otherKey]: {
        count: Number(otherQty),
        type: otherType,
        rent: otherType === "Rented" ? Number(otherRent || 0) : 0
      }
    }));

    setOtherKey("");
    setOtherQty(1);
    setOtherType("Owned");
    setOtherRent("");
  };

  /* ================= SAVE ================= */

  const saveMachinery = async () => {
    for (const k in machines) {
      await axios.post("http://localhost:5000/api/machinery/add", {
        farmerId,
        machineName: k,
        machineType: machines[k].type,
        count: machines[k].count,
        rentPerDay: machines[k].type === "Rented" ? machines[k].rent : 0
      });
    }
    navigate(`/final-success?farmerId=${farmerId}`);
  };

  /* ================= UI ================= */

  const renderGrid = list => (
    <div className="machine-grid">
      {list.map(m => (
        <div
          key={m.key}
          className={`machine-card ${machines[m.key] ? "active" : ""}`}
          onClick={() => toggleCard(m.key)}
        >
          {m.img && <img src={m.img} alt={m.en} />}
          <h4>{m.en}</h4>
          <p>{m.kn}</p>

          {machines[m.key] && (
            <>
              <input
                type="number"
                min="1"
                value={machines[m.key].count}
                onClick={e => e.stopPropagation()}
                onChange={e => update(m.key, "count", e.target.value)}
              />

              <select
                value={machines[m.key].type}
                onClick={e => e.stopPropagation()}
                onChange={e => update(m.key, "type", e.target.value)}
              >
                <option>Owned</option>
                <option>Rented</option>
              </select>

              {machines[m.key].type === "Rented" && (
                <input
                  type="number"
                  placeholder="Rent / Day ₹"
                  value={machines[m.key].rent}
                  onClick={e => e.stopPropagation()}
                  onChange={e => update(m.key, "rent", e.target.value)}
                />
              )}

              <button
                onClick={e => {
                  e.stopPropagation();
                  toggleCard(m.key);
                }}
              >
                ❌ Remove
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="machinery-container">
      <h2>🚜 Machinery Details / ಯಂತ್ರೋಪಕರಣ ವಿವರಗಳು</h2>

      <h3>Heavy Machinery (ಭಾರೀ ಯಂತ್ರಗಳು)</h3>
      {renderGrid(heavyMachinery)}

      <h3>Light Machinery (ಲಘು ಯಂತ್ರಗಳು)</h3>
      {renderGrid(lightMachinery)}

      <h3>Other Machinery (ಇತರೆ ಯಂತ್ರಗಳು)</h3>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <select value={otherKey} onChange={e => setOtherKey(e.target.value)}>
          <option value="">Select Machine</option>
          {otherMachines.map(m => (
            <option key={m.key} value={m.key}>
              {m.en} – {m.kn}
            </option>
          ))}
        </select>

        <input
          type="number"
          min="1"
          placeholder="Quantity"
          value={otherQty}
          onChange={e => setOtherQty(e.target.value)}
        />

        <select value={otherType} onChange={e => setOtherType(e.target.value)}>
          <option>Owned</option>
          <option>Rented</option>
        </select>

        {otherType === "Rented" && (
          <input
            type="number"
            placeholder="Rent / Day ₹"
            value={otherRent}
            onChange={e => setOtherRent(e.target.value)}
          />
        )}

        <button onClick={addOtherMachine}>➕ Add</button>
      </div>

      <button className="save-btn" onClick={saveMachinery}>
        Save & Continue →
      </button>
    </div>
  );
}
