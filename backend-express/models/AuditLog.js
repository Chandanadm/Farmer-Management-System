import { useEffect, useState } from "react";
import axios from "axios";

export default function AuditLog() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/audit-logs")
      .then(res => setLogs(res.data));
  }, []);

  return (
    <div>
      <h2>Audit Log History</h2>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Farmer ID</th>
            <th>Action</th>
            <th>Admin</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {logs.map(l => (
            <tr key={l._id}>
              <td>{l.farmerId}</td>
              <td>{l.action}</td>
              <td>{l.admin}</td>
              <td>{new Date(l.time).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
