import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./FinalSuccess.css";

export default function FinalSuccess() {
  const navigate = useNavigate();

  const farmerId =
    new URLSearchParams(window.location.search).get("farmerId") ||
    localStorage.getItem("farmerId");

  const [farmer, setFarmer] = useState(null);
  const [lands, setLands] = useState([]);
  const [animals, setAnimals] = useState([]);
  const [machines, setMachines] = useState([]);

  useEffect(() => {
    if (!farmerId) return;

    const loadReport = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/report/${farmerId}`
        );

        setFarmer(res.data.farmer);
        setLands(res.data.lands || []);
        setAnimals(res.data.animals || []);
        setMachines(res.data.machines || []);
      } catch (err) {
        console.error("FINAL REPORT ERROR:", err);
      }
    };

    loadReport();
  }, [farmerId]);

  if (!farmer) return null;

  /* ✅ DOWNLOAD REPORT (NO LIBRARY) */
  const downloadReport = () => {
    let content = `
FARMER REGISTRATION REPORT
--------------------------
Farmer ID : ${farmer.farmerId}
Name      : ${farmer.name}
Village   : ${farmer.village}
Status    : ${farmer.status}

LAND DETAILS
------------
`;

    lands.forEach(l => {
      content += `Survey ${l.surveyNumber} | Size: ${l.landSize} | Soil: ${l.soilType}\n`;
    });

    content += `

ANIMAL DETAILS
--------------
`;

    animals.forEach(a => {
      content += `${a.animalType} - ${a.breed} - Count: ${a.count}\n`;
    });

    content += `

MACHINERY DETAILS
-----------------
`;

    machines.forEach(m => {
      content += `${m.machineName} - Count: ${m.count}\n`;
    });

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `Farmer_Report_${farmer.farmerId}.txt`;
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="final-container">
      <h2>Registration Completed Successfully</h2>

      {/* FARMER INFO */}
      <div className="farmer-info">
        <p><b>Farmer ID:</b> {farmer.farmerId}</p>
        <p><b>Name:</b> {farmer.name}</p>
        <p><b>Village:</b> {farmer.village}</p>
        <p><b>Status:</b> {farmer.status}</p>
      </div>

      {/* LAND */}
      <div className="section-box">
        <h3>🌾 Land Details</h3>
        {lands.length === 0 ? (
          <p className="no-data">No land details</p>
        ) : (
          <ul>
            {lands.map(l => (
              <li key={l._id}>
                Survey {l.surveyNumber} | {l.landSize} | {l.soilType}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* ANIMALS */}
      <div className="section-box">
        <h3>🐄 Animal Details</h3>
        {animals.length === 0 ? (
          <p className="no-data">No animals</p>
        ) : (
          <ul>
            {animals.map(a => (
              <li key={a._id}>
                {a.animalType} – {a.breed} – Count: {a.count}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* MACHINERY */}
      <div className="section-box">
        <h3>🚜 Machinery Details</h3>
        {machines.length === 0 ? (
          <p className="no-data">No machinery</p>
        ) : (
          <ul>
            {machines.map(m => (
              <li key={m._id}>
                {m.machineName} – Count: {m.count}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* ACTIONS */}
      <div className="final-actions">
        <button onClick={downloadReport}>⬇ Download Report</button>
        <button onClick={() => navigate("/")}>Home</button>
      </div>
    </div>
  );
}
