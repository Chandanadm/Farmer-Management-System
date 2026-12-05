import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState, useMemo } from "react";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const intervalRef = useRef(null);

  /* 🌄 BACKGROUND SLIDES */
  const slides = useMemo(() => [
    { img: "/farm-bg.jpg" },
    { img: "/home-bg.jpg" }
  ], []);

  /* 🟢 FEATURE CARDS */
  const features = useMemo(() => [
    {
      icon: "verified",
      en: "Digital Farmer Verification",
      kn: "ಡಿಜಿಟಲ್ ರೈತ ಪರಿಶೀಲನೆ"
    },
    {
      icon: "agriculture",
      en: "Land, Animal & Machinery Validation",
      kn: "ಭೂಮಿ, ಪಶು ಮತ್ತು ಯಂತ್ರೋಪಕರಣ ಪರಿಶೀಲನೆ"
    },
    {
      icon: "how_to_reg",
      en: "Admin Approval Workflow",
      kn: "ನಿರ್ವಾಹಕ ಅನುಮೋದನೆ ವ್ಯವಸ್ಥೆ"
    }
  ], []);

  /* ✨ HERO TEXTS (EN + KN) */
  const heroTexts = useMemo(() => [
    {
      en: "Discovering the power of data and analytics to modernize agriculture",
      kn: "ಕೃಷಿಯನ್ನು ಆಧುನಿಕಗೊಳಿಸಲು ಡೇಟಾ ಮತ್ತು ವಿಶ್ಲೇಷಣೆಯ ಶಕ್ತಿ"
    },
    {
      en: "Empowering farmers through transparent digital verification systems",
      kn: "ಪಾರದರ್ಶಕ ಡಿಜಿಟಲ್ ಪರಿಶೀಲನೆಯ ಮೂಲಕ ರೈತರ ಶಕ್ತೀಕರಣ"
    },
    {
      en: "Enabling smarter decisions with real-time land and livestock insights",
      kn: "ಭೂಮಿ ಮತ್ತು ಪಶುಗಳ ತಕ್ಷಣದ ಮಾಹಿತಿಯಿಂದ ಉತ್ತಮ ನಿರ್ಧಾರಗಳು"
    },
    {
      en: "Building a trusted bridge between farmers and government services",
      kn: "ರೈತರು ಮತ್ತು ಸರ್ಕಾರದ ಸೇವೆಗಳ ನಡುವೆ ನಂಬಿಕೆಯ ಸೇತುವೆ"
    }
  ], []);

  const [bgIndex, setBgIndex] = useState(0);
  const [featureIndex, setFeatureIndex] = useState(0);

  /* 🖊️ TYPING STATES */
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [lang, setLang] = useState("en");

  /* 🌄 BACKGROUND SLIDER */
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setBgIndex(i => (i + 1) % slides.length);
    }, 5000);

    return () => clearInterval(intervalRef.current);
  }, [slides.length]);

  /* 🔁 FEATURE ROTATION */
  useEffect(() => {
    const fInterval = setInterval(() => {
      setFeatureIndex(i => (i + 1) % features.length);
    }, 3000);

    return () => clearInterval(fInterval);
  }, [features.length]);

  /* ✨ TYPING EFFECT (EN → KN → NEXT LINE) */
  useEffect(() => {
    const currentText = heroTexts[textIndex][lang];

    if (charIndex < currentText.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + currentText.charAt(charIndex));
        setCharIndex(c => c + 1);
      }, 40);
      return () => clearTimeout(timeout);
    } else {
      const pause = setTimeout(() => {
        setDisplayText("");
        setCharIndex(0);

        if (lang === "en") {
          setLang("kn");
        } else {
          setLang("en");
          setTextIndex(i => (i + 1) % heroTexts.length);
        }
      }, 2000);

      return () => clearTimeout(pause);
    }
  }, [charIndex, textIndex, lang, heroTexts]);

  return (
    <div className="home">
      {/* 🌄 BACKGROUND */}
      <div
        className="slide-bg fade"
        style={{ backgroundImage: `url(${slides[bgIndex].img})` }}
      />

      <div className="overlay">
        {/* LEFT TEXT */}
        <div className="left-card">
          <h1 className="typing-text">{displayText}</h1>

          {/* 🔢 CREATIVE STATS */}
          <div className="stats-row">
            <div className="stat-box">
              <h2>12,480+</h2>
              <p>Registered Farmers</p>
              <span>ನೋಂದಾಯಿತ ರೈತರು</span>
            </div>

            <div className="stat-box">
              <h2>9,200+</h2>
              <p>Verified Profiles</p>
              <span>ಪರಿಶೀಲಿತ ಪ್ರೊಫೈಲ್‌ಗಳು</span>
            </div>

            <div className="stat-box">
              <h2>680+</h2>
              <p>Villages Covered</p>
              <span>ಗ್ರಾಮಗಳು</span>
            </div>
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="right-card creative-card">
          <span className="gov-badge">Government Verified</span>

          <h3 className="title-animate">
            Smart Farmer Verification System
          </h3>

          <div className="feature-card">
            <span className="material-icons feature-icon">
              {features[featureIndex].icon}
            </span>

            <p className="feature-text">
              {features[featureIndex].en}
            </p>

            <p className="feature-text kn">
              {features[featureIndex].kn}
            </p>
          </div>

          <button
            className="cta-btn"
            onClick={() => navigate("/register")}
          >
            🚜 Start Farmer Registration
          </button>
        </div>
      </div>
    </div>
  );
}
