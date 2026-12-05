import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminFarmers() {
  const [farmers, setFarmers] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/farmers")
      .then(res => setFarmers(res.data));
  }, []);

  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/api/farmers/${id}`, { status });
    setFarmers(farmers.map(f =>
      f._id === id ? { ...f, status } : f
    ));
  };

  const remove = async (id) => {
    await axios.delete(`http://localhost:5000/api/farmers/${id}`);
    setFarmers(farmers.filter(f => f._id !== id));
  };

  return (
    <div>
      <h2>Admin – Farmer Registrations</h2>

      <table className="data-table">
        <thead>
          <tr>
            <th>Farmer ID</th>
            <th>Name</th>
            <th>Village</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {farmers.map(f => (
            <tr key={f._id}>
              <td>{f.farmerId}</td>
              <td>{f.name}</td>
              <td>{f.village}</td>
              <td>{f.status}</td>
              <td>
                <button onClick={() => updateStatus(f._id, "Approved")}>
                  Approve
                </button>
                <button onClick={() => updateStatus(f._id, "Rejected")}>
                  Reject
                </button>
                <button onClick={() => remove(f._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
