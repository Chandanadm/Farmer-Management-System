// src/components/Navbar.js
import { Link } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [lang, setLang] = useState("en");

  const farmerId = localStorage.getItem("farmerId") || "";

  const TEXT = {
    en: {
      home: "HOME",
      farmer: "FARMER REGISTRATION",
      land: "LAND DETAILS",
      animal: "ANIMAL HUSBANDRY",
      machinery: "MACHINERY DETAILS",
      final: "FINAL REPORT",
      admin: "ADMIN DASHBOARD",
      login: "Login",
    },
    kn: {
      home: "ಮುಖಪುಟ",
      farmer: "ರೈತ ನೋಂದಣಿ",
      land: "ಭೂಮಿ ವಿವರಗಳು",
      animal: "ಪಶು ಪಾಲನೆ",
      machinery: "ಯಂತ್ರೋಪಕರಣಗಳು",
      final: "ಅಂತಿಮ ವರದಿ",
      admin: "ನಿರ್ವಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      login: "ಲಾಗಿನ್",
    },
  };

  return (
    <>
      <div className="topbar">
        <div className="logos">
          <img src="/gov.png" alt="Government of Karnataka" />
          <img src="/ncfc.png" alt="NCFC" />
          <img src="/krishis.png" alt="Krishi" />
        </div>

        <div className="top-actions">
          <select onChange={e => setLang(e.target.value)} defaultValue="en">
            <option value="en">English</option>
            <option value="kn">ಕನ್ನಡ</option>
          </select>

          <Link className="login-btn" to="/login">
            {TEXT[lang].login}
          </Link>
        </div>
      </div>

      <nav className="main-nav">
        <Link to="/">{TEXT[lang].home}</Link>
        <Link to="/register">{TEXT[lang].farmer}</Link>
        <Link to="/land">{TEXT[lang].land}</Link>
        <Link to="/animal">{TEXT[lang].animal}</Link>
        <Link to="/machinery">{TEXT[lang].machinery}</Link>

        {/* FINAL REPORT – ALWAYS WITH farmerId */}
        <Link to={`/final-success?farmerId=${farmerId}`}>
          {TEXT[lang].final}
        </Link>

        <Link
          to="/admin-login"
          style={{ color: "#b71c1c", fontWeight: "bold", marginLeft: "10px" }}
        >
          {TEXT[lang].admin}
        </Link>
      </nav>
    </>
  );
}
