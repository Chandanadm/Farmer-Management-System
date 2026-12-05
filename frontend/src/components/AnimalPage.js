import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import "./AnimalPage.css";

export default function AnimalPage() {
  const farmerId = new URLSearchParams(window.location.search).get("farmerId");

  const [animals, setAnimals] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    animalType: "",
    breed: "",
    count: "",
    vaccinated: "No",
    vaccinationDate: "", // ✅ ADDED
    milkPerDay: "",
    eggsPerDay: "",
    milkPrice: "",
    eggPrice: ""
  });

  const milkAnimals = [
    "Cow (ಹಸು)",
    "Buffalo (ಎಮ್ಮೆ)",
    "Goat (ಮೇಕೆ)",
    "Horse (ಕುದುರೆ)",
    "Pig (ಹಂದಿ)",
    "Sheep (ಕುರಿ)",
    "Donkey (ಕತ್ತೆ)" // ✅ ADDED
  ];

  const eggAnimals = ["Poultry (ಕೋಳಿ)"];

  const animalBreeds = {
    "Cow (ಹಸು)": [
      "Hallikar (ಹಳ್ಳಿಕಾರ್)",
      "Amrit Mahal (ಅಮೃತ ಮಹಲ್)",
      "Gir (ಗಿರ್)",
      "Ongole (ಒಂಗೋಲೆ)",
      "Kankrej (ಕಾಂಕ್ರೇಜ್)",
      "Jersey (ಜೆರ್ಸಿ)",
      "Holstein Friesian (ಎಚ್ ಎಫ್)",
      "Deoni (ದಿಯೋನಿ)",
      "Red Sindhi (ರೆಡ್ ಸಿಂಧಿ)",
      "Sahiwal (ಸಾಹಿವಾಲ್)"
    ],

    "Buffalo (ಎಮ್ಮೆ)": [
      "Murrah (ಮುರ್ರಾ)",
      "Surti (ಸೂರ್ತಿ)",
      "Jaffarabadi (ಜಾಫರಾಬಾದಿ)",
      "Bhadawari (ಭದಾವರಿ)",
      "Nili-Ravi (ನಿಲಿ ರವಿ)",
      "Mehsana (ಮೆಹಸಾನಾ)",
      "Pandharpuri (ಪಂಧರ್ಪುರಿ)"
    ],

    "Goat (ಮೇಕೆ)": [
      "Osmanabadi (ಒಸ್ಮಾನಾಬಾದಿ)",
      "Boer (ಬೋರ್)",
      "Jamunapari (ಜಮುನಾ ಪಾರಿ)",
      "Beetal (ಬೀಟಲ್)",
      "Black Bengal (ಬ್ಲಾಕ್ ಬೆಂಗಾಲ್)",
      "Sirohi (ಸಿರೋಹಿ)",
      "Malabari (ಮಲಬಾರಿ)",
      "Kanni Adu (ಕನ್ನಿ ಆಡು)"
    ],

    "Poultry (ಕೋಳಿ)": [
      "Layer (ಲೇಯರ್)",
      "Broiler (ಬ್ರಾಯ್ಲರ್)",
      "Country Chicken / Nati (ನಾಡಿ ಕೋಳಿ)",
      "Kadaknath (ಕಡಕನಾಥ್)",
      "Vanaraja (ವನರಾಜ)",
      "Gramapriya (ಗ್ರಾಮಪ್ರಿಯಾ)",
      "Giriraja (ಗಿರಿರಾಜ)",
      "White Leghorn (ವೈಟ್ ಲೆಘೋರ್ಣ್)"
    ],

    "Fish (ಮೀನು)": [
      "Rohu (ರೋಹು)",
      "Catla (ಕಟ್ಲಾ)",
      "Mrigal (ಮೃಗಲ್)",
      "Tilapia (ತಿಲಾಪಿಯಾ)",
      "Common Carp (ಸಾಮಾನ್ಯ ಕಾರ್ಪ್)",
      "Grass Carp (ಗ್ರಾಸ್ ಕಾರ್ಪ್)",
      "Silver Carp (ಸಿಲ್ವರ್ ಕಾರ್ಪ್)",
      "Pangasius (ಪಂಗಾಸಿಯಸ್)"
    ],

    "Horse (ಕುದುರೆ)": [
      "Marwari (ಮಾರ್ವಾರಿ)",
      "Kathiawari (ಕಠಿಯಾವಾರಿ)",
      "Arabian (ಅರೇಬಿಯನ್)",
      "Thoroughbred (ಥರೊಬ್ರೆಡ್)",
      "Sindhi (ಸಿಂಧಿ)",
      "Spiti (ಸ್ಪಿತಿ)",
      "Manipuri (ಮಣಿಪುರಿ)",
      "Zanskari (ಜಾನ್ಸ್ಕಾರಿ)",
      "Bhutia (ಭೂಟಿಯಾ)"
    ],

    "Pig (ಹಂದಿ)": [
      "Large White Yorkshire (ಲಾರ್ಜ್ ವೈಟ್ ಯಾರ್ಕ್‌ಶೈರ್)",
      "Landrace (ಲ್ಯಾಂಡ್ರೇಸ್)",
      "Hampshire (ಹ್ಯಾಂಪ್ಶೈರ್)",
      "Duroc (ಡ್ಯೂರಾಕ್)",
      "Ghungroo (ಘುಂಗ್ರೂ)",
      "Niang Megha (ನಿಯಾಂಗ್ ಮೇಘಾ)",
      "Agonda Goan Pig (ಗೋವಾ ಹಂದಿ)",
      "Desi Pig (ನಾಡಿ ಹಂದಿ)"
    ],

    "Sheep (ಕುರಿ)": [
      "Mandya (ಮಂಡ್ಯ)",
      "Deccani (ಡೆಕ್ಕಾಣಿ)",
      "Bellary (ಬೆಳ್ಳಾರಿ)",
      "Kenguri (ಕೆಂಗುರಿ)",
      "Hassan (ಹಾಸನ)",
      "Ramanagara (ರಾಮನಗರ)",
      "Nellore (ನೆಲ್ಲೂರು)",
      "Mecheri (ಮೆಚೇರಿ)",
      "Marwari (ಮಾರ್ವಾರಿ)"
    ],

    /* 🫏 DONKEY BREEDS — ADDED */
    "Donkey (ಕತ್ತೆ)": [
      "Spiti Donkey",
      "Halari Donkey",
      "Kathiawari Donkey",
      "Sindhi Donkey",
      "Desi Donkey"
    ]
  };

  const loadAnimals = useCallback(async () => {
    const res = await axios.get(
      `http://localhost:5000/api/animal/${farmerId}`
    );
    setAnimals(res.data);
  }, [farmerId]);

  useEffect(() => {
    loadAnimals();
  }, [loadAnimals]);

  const saveAnimal = async () => {
    const milkIncome = milkAnimals.includes(form.animalType)
      ? Number(form.milkPerDay || 0) * Number(form.milkPrice || 0)
      : 0;

    const eggIncome = eggAnimals.includes(form.animalType)
      ? Number(form.eggsPerDay || 0) * Number(form.eggPrice || 0)
      : 0;

    const dailyIncome = milkIncome + eggIncome;

    const payload = {
      farmerId,
      ...form,
      count: Number(form.count),
      milkPerDay: Number(form.milkPerDay || 0),
      eggsPerDay: Number(form.eggsPerDay || 0),
      milkPrice: Number(form.milkPrice || 0),
      eggPrice: Number(form.eggPrice || 0),
      dailyIncome,
      monthlyIncome: dailyIncome * 30,
      yearlyIncome: dailyIncome * 365
    };

    editId
      ? await axios.put(
          `http://localhost:5000/api/animal/update/${editId}`,
          payload
        )
      : await axios.post(
          `http://localhost:5000/api/animal/add`,
          payload
        );

    setEditId(null);
    setForm({
      animalType: "",
      breed: "",
      count: "",
      vaccinated: "No",
      vaccinationDate: "",
      milkPerDay: "",
      eggsPerDay: "",
      milkPrice: "",
      eggPrice: ""
    });

    loadAnimals();
  };

  const editAnimal = a => {
    setEditId(a._id);
    setForm(a);
  };

  const deleteAnimal = async id => {
    if (!window.confirm("Delete record?")) return;
    await axios.delete(
      `http://localhost:5000/api/animal/delete/${id}`
    );
    loadAnimals();
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text("Animal Husbandry Income Report", 105, 15, { align: "center" });

    autoTable(doc, {
      startY: 25,
      head: [[
        "Animal",
        "Breed",
        "Count",
        "Milk/Day",
        "Eggs/Day",
        "Vaccinated",
        "Vaccination Date",
        "Daily ₹",
        "Monthly ₹",
        "Yearly ₹"
      ]],
      body: animals.map(a => [
        a.animalType,
        a.breed,
        a.count,
        a.milkPerDay,
        a.eggsPerDay,
        a.vaccinated,
        a.vaccinationDate || "-",
        a.dailyIncome,
        a.monthlyIncome,
        a.yearlyIncome
      ])
    });

    doc.save(`Farmer_${farmerId}_Report.pdf`);
  };

  return (
    <div className="animal-page">

      <div className="top-card">
        <div className="image-box">
          <img src="/Animalhusbandry.png" alt="Animals" />
        </div>

        <div className="form-card">
          <h2>Animal Husbandry</h2>
          <p><b>Farmer ID:</b> {farmerId}</p>

          <select
            value={form.animalType}
            onChange={e =>
              setForm({
                ...form,
                animalType: e.target.value,
                breed: ""
              })
            }
          >
            <option value="">Select Animal</option>
            {Object.keys(animalBreeds).map(a => (
              <option key={a}>{a}</option>
            ))}
          </select>

          <select
            disabled={!form.animalType}
            value={form.breed}
            onChange={e =>
              setForm({ ...form, breed: e.target.value })
            }
          >
            <option value="">Select Breed</option>
            {form.animalType &&
              animalBreeds[form.animalType].map(b => (
                <option key={b}>{b}</option>
              ))}
          </select>

          <input
            type="number"
            placeholder="Count"
            value={form.count}
            onChange={e =>
              setForm({ ...form, count: e.target.value })
            }
          />

          {/* 🥛 MILK — UNCHANGED */}
          {milkAnimals.includes(form.animalType) && (
            <>
              <input
                type="number"
                placeholder="Milk / Day (L)"
                value={form.milkPerDay}
                onChange={e =>
                  setForm({ ...form, milkPerDay: e.target.value })
                }
              />
              <input
                type="number"
                placeholder="Milk Price ₹"
                value={form.milkPrice}
                onChange={e =>
                  setForm({ ...form, milkPrice: e.target.value })
                }
              />
            </>
          )}

          {eggAnimals.includes(form.animalType) && (
            <>
              <input
                type="number"
                placeholder="Eggs / Day"
                value={form.eggsPerDay}
                onChange={e =>
                  setForm({ ...form, eggsPerDay: e.target.value })
                }
              />
              <input
                type="number"
                placeholder="Egg Price ₹"
                value={form.eggPrice}
                onChange={e =>
                  setForm({ ...form, eggPrice: e.target.value })
                }
              />
            </>
          )}

          <select
            value={form.vaccinated}
            onChange={e =>
              setForm({
                ...form,
                vaccinated: e.target.value
              })
            }
          >
            <option>No</option>
            <option>Yes</option>
          </select>

          {/* 💉 VACCINATION DATE — ADDED */}
          {form.vaccinated === "Yes" && (
            <input
              type="date"
              value={form.vaccinationDate}
              onChange={e =>
                setForm({
                  ...form,
                  vaccinationDate: e.target.value
                })
              }
            />
          )}

          <button onClick={saveAnimal}>
            {editId ? "Update" : "Save"}
          </button>
        </div>
      </div>

      <div className="pdf-btn">
        <button onClick={downloadPDF}>
          📄 Download Govt PDF
        </button>
      </div>

      <table className="animal-table">
        <thead>
          <tr>
            <th>Animal</th>
            <th>Breed</th>
            <th>Count</th>
            <th>Milk / Day</th>
            <th>Eggs / Day</th>
            <th>Vaccinated</th>
            <th>Vaccination Date</th>
            <th>Daily ₹</th>
            <th>Monthly ₹</th>
            <th>Yearly ₹</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {animals.map(a => (
            <tr key={a._id}>
              <td>{a.animalType}</td>
              <td>{a.breed}</td>
              <td>{a.count}</td>
              <td>{a.milkPerDay}</td>
              <td>{a.eggsPerDay}</td>
              <td>{a.vaccinated}</td>
              <td>{a.vaccinationDate || "-"}</td>
              <td>₹ {a.dailyIncome}</td>
              <td>₹ {a.monthlyIncome}</td>
              <td>₹ {a.yearlyIncome}</td>
              <td>
                <button onClick={() => editAnimal(a)}>✏️</button>
                <button onClick={() => deleteAnimal(a._id)}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: "30px", textAlign: "right" }}>
        <button
          onClick={() =>
            window.location.href = `/machinery?farmerId=${farmerId}`
          }
        >
          Next: Machinery →
        </button>
      </div>

    </div>
  );
}
