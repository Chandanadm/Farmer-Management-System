import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import Register from "./components/Register";
import Login from "./components/Login";
import AnimalPage from "./components/AnimalPage";
import AdminView from "./components/AdminView";
import AdminLogin from "./components/AdminLogin";
import LandPage from "./components/LandPage";
import MachineryPage from "./components/MachineryPage";
import FinalSuccess from "./components/FinalSuccess";   // ✅ ADD THIS

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* HOME */}
        <Route path="/" element={<Dashboard />} />

        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* FARMER MODULES */}
        <Route path="/land" element={<LandPage />} />
        <Route path="/animal" element={<AnimalPage />} />
        <Route path="/machinery" element={<MachineryPage />} />

        {/* ✅ FINAL REPORT (IMPORTANT) */}
        <Route path="/final-success" element={<FinalSuccess />} />

        {/* ADMIN AUTH */}
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* ADMIN DASHBOARD */}
        <Route path="/admin" element={<AdminView />} />
      </Routes>
    </>
  );
}

export default App;
