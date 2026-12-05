import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminAnimalView() {
  const [animals, setAnimals] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/animal")
      .then(res => setAnimals(res.data));
  }, []);

  const remove = async (id) => {
    await axios.delete(`http://localhost:5000/animal/${id}`);
    setAnimals(animals.filter(a => a._id !== id));
  };

  return (
    <div>
      <h2>Admin – Animal Records</h2>

      <table className="data-table">
        <thead>
          <tr>
            <th>Farmer ID</th>
            <th>Animal</th>
            <th>Breed</th>
            <th>Count</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {animals.map(a => (
            <tr key={a._id}>
              <td>{a.farmerId}</td>
              <td>{a.animalType}</td>
              <td>{a.breed || "-"}</td>
              <td>{a.count}</td>
              <td>
                <button onClick={() => remove(a._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
