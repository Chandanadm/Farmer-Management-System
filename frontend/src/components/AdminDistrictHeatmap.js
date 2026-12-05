import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "./AdminLayout";
import Breadcrumb from "./Breadcrumb";

export default function AdminDistrictHeatmap() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/admin/district-count")
      .then(res => setData(res.data));
  }, []);

  const max = Math.max(...data.map(d => d.count), 1);

  return (
    <AdminLayout>
      <Breadcrumb />
      <h2>District-wise Farmer Distribution</h2>

      <div className="heatmap">
        {data.map(d => (
          <div
            key={d.district}
            className="heat-cell"
            style={{
              background: `rgba(11,95,165,${d.count / max})`
            }}
          >
            <b>{d.district}</b>
            <span>{d.count} Farmers</span>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
