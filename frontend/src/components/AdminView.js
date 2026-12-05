import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import "./AdminView.css";

export default function AdminView() {

  const [farmers, setFarmers] = useState([]);
  const [lands, setLands] = useState([]);
  const [animals, setAnimals] = useState([]);
  const [machines, setMachines] = useState([]);

  const [openFarmerId, setOpenFarmerId] = useState(null);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [lang, setLang] = useState("en");

  const TEXT = {
    en: {
      land: "Land Details",
      animal: "Animal Details",
      machine: "Machinery Details",
      survey: "Survey No",
      size: "Land Size",
      soil: "Soil Type",
      irrigation: "Irrigation"
    },
    kn: {
      land: "ಭೂಮಿ ವಿವರಗಳು",
      animal: "ಪಶು ವಿವರಗಳು",
      machine: "ಯಂತ್ರೋಪಕರಣ ವಿವರಗಳು",
      survey: "ಸರ್ವೆ ಸಂಖ್ಯೆ",
      size: "ಭೂಮಿಯ ಗಾತ್ರ",
      soil: "ಮಣ್ಣಿನ ಪ್ರಕಾರ",
      irrigation: "ನೀರಾವರಿ"
    }
  };

  /* ✅ FIX: useCallback */
  const loadFarmers = useCallback(async () => {
    const res = await axios.get(
      `http://localhost:5000/api/farmer/paged?page=${page}&limit=10&status=${statusFilter}`
    );
    setFarmers(res.data.farmers || []);
    setTotalPages(res.data.totalPages || 1);
  }, [page, statusFilter]);

  useEffect(() => {
    loadFarmers();
  }, [loadFarmers]);

  const loadDetails = async (farmerId) => {
    const [l, a, m] = await Promise.all([
      axios.get(`http://localhost:5000/api/land/${farmerId}`),
      axios.get(`http://localhost:5000/api/animal/${farmerId}`),
      axios.get(`http://localhost:5000/api/machinery/${farmerId}`)
    ]);
    setLands(l.data || []);
    setAnimals(a.data || []);
    setMachines(m.data || []);
  };

  const toggleDetails = async (farmerId) => {
    if (openFarmerId === farmerId) {
      setOpenFarmerId(null);
    } else {
      setOpenFarmerId(farmerId);
      await loadDetails(farmerId);
    }
  };

  const updateStatus = async (id, status) => {
    await axios.put(
      `http://localhost:5000/api/farmer/status/${id}`,
      { status }
    );
    loadFarmers();
  };

  const deleteFarmer = async (id) => {
    if (!window.confirm("Delete farmer?")) return;
    await axios.delete(`http://localhost:5000/api/farmer/${id}`);
    loadFarmers();
  };

  const exportExcel = () => {
    let csv = "Farmer ID,Name,Village,Status\n";
    farmers.forEach(f => {
      csv += `${f.farmerId},${f.name},${f.village},${f.status}\n`;
    });

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "farmers.xlsx";
    a.click();
  };

  return (
    <div className="admin-container">

      <h1>🛡️ Admin Dashboard</h1>

      <div className="top-bar">
        <input
          placeholder="Search by ID or Name"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={e => {
            setPage(1);
            setStatusFilter(e.target.value);
          }}
        >
          <option value="">All Status</option>
          <option>Pending</option>
          <option>Approved</option>
          <option>Rejected</option>
        </select>

        <button onClick={exportExcel}>Export Excel</button>
        <button onClick={() => window.print()}>Print / PDF</button>
        <button onClick={() => setLang(lang === "en" ? "kn" : "en")}>
          {lang === "en" ? "ಕನ್ನಡ" : "English"}
        </button>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th></th>
            <th>Farmer ID</th>
            <th>Name</th>
            <th>Village</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {farmers
            .filter(f =>
              f.farmerId.toLowerCase().includes(search.toLowerCase()) ||
              f.name.toLowerCase().includes(search.toLowerCase())
            )
            .map(f => (
              <>
                <tr key={f._id}>
                  <td className="arrow" onClick={() => toggleDetails(f.farmerId)}>
                    {openFarmerId === f.farmerId ? "▼" : "▶"}
                  </td>
                  <td>{f.farmerId}</td>
                  <td>{f.name}</td>
                  <td>{f.village}</td>
                  <td>{f.status}</td>
                  <td>
                    {f.status === "Pending" && (
                      <>
                        <button onClick={() => updateStatus(f._id, "Approved")}>Approve</button>
                        <button onClick={() => updateStatus(f._id, "Rejected")}>Reject</button>
                      </>
                    )}
                    <button onClick={() => deleteFarmer(f._id)}>Delete</button>
                  </td>
                </tr>

                {openFarmerId === f.farmerId && (
                  <tr className="details-row">
                    <td colSpan="6">
                      <div className="details-card">

                        <h3>{TEXT[lang].land}</h3>
                        <table className="details-table">
                          <tbody>
                            {lands.map(l => (
                              <>
                                <tr><td>{TEXT[lang].survey}</td><td>{l.surveyNumber}</td></tr>
                                <tr><td>{TEXT[lang].size}</td><td>{l.landSize}</td></tr>
                                <tr><td>{TEXT[lang].soil}</td><td>{l.soilType}</td></tr>
                                <tr><td>{TEXT[lang].irrigation}</td><td>{l.irrigation}</td></tr>
                              </>
                            ))}
                          </tbody>
                        </table>

                        <h3>{TEXT[lang].animal}</h3>
                        <table className="details-table">
                          <thead>
                            <tr><th>Animal</th><th>Breed</th><th>Count</th></tr>
                          </thead>
                          <tbody>
                            {animals.map(a => (
                              <tr key={a._id}>
                                <td>{a.animalType}</td>
                                <td>{a.breed}</td>
                                <td>{a.count}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>

                        <h3>{TEXT[lang].machine}</h3>
                        <table className="details-table">
                          <thead>
                            <tr><th>Machine</th><th>Type</th><th>Count</th></tr>
                          </thead>
                          <tbody>
                            {machines.map(m => (
                              <tr key={m._id}>
                                <td>{m.machineName}</td>
                                <td>{m.machineType}</td>
                                <td>{m.count}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>

                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
        </tbody>
      </table>

      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</button>
        <span>{page} / {totalPages}</span>
        <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next</button>
      </div>

    </div>
  );
}
