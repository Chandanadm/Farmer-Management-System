import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  TextField,
  Button,
  Stepper,
  Step,
  StepLabel,
  Typography,
  MenuItem,
  Switch
} from "@mui/material";
import "./Register.css";

export default function Register() {
  const navigate = useNavigate();

  const [activeStep, setActiveStep] = useState(0);
  const [otpSent, setOtpSent] = useState(false);
  const [lang, setLang] = useState("en");

  const TEXT = {
    en: {
      title: "Farmer Registration",
      name: "Farmer Name",
      age: "Age",
      district: "District",
      taluk: "Taluk",
      village: "Village",
      aadhaar: "Aadhaar Number",
      username: "Username",
      password: "Password",
      sendOtp: "SEND OTP",
      next: "NEXT",
      register: "REGISTER FARMER",
      upload: "Upload Farmer Photo"
    },
    kn: {
      title: "ರೈತ ನೋಂದಣಿ",
      name: "ರೈತನ ಹೆಸರು",
      age: "ವಯಸ್ಸು",
      district: "ಜಿಲ್ಲೆ",
      taluk: "ತಾಲೂಕು",
      village: "ಗ್ರಾಮ",
      aadhaar: "ಆಧಾರ್ ಸಂಖ್ಯೆ",
      username: "ಬಳಕೆದಾರ ಹೆಸರು",
      password: "ಪಾಸ್‌ವರ್ಡ್",
      sendOtp: "OTP ಕಳುಹಿಸಿ",
      next: "ಮುಂದೆ",
      register: "ರೈತ ನೋಂದಣಿ",
      upload: "ರೈತನ ಫೋಟೋ ಅಪ್ಲೋಡ್"
    }
  };

  const locationData = {
    Bengaluru: {
      North: ["Yelahanka", "Hebbal"],
      South: ["JP Nagar", "Banashankari"]
    },
    Mysuru: {
      North: ["Hunsur", "K R Nagar"],
      South: ["Nanjangud", "T Narasipura"]
    }
  };

  const [form, setForm] = useState({
    farmerId: "",
    name: "",
    age: "",
    district: "",
    taluk: "",
    village: "",
    aadhaar: "",
    username: "",
    password: "",
    status: "Pending"
  });

  useEffect(() => {
    setForm(f => ({
      ...f,
      farmerId: "FRM" + Math.floor(100000 + Math.random() * 900000)
    }));
  }, []);

  const steps = ["Personal", "Location", "Account"];

  const stepValid = () => {
    if (activeStep === 0) return form.name && Number(form.age) >= 18;
    if (activeStep === 1) return form.district && form.taluk && form.village;
    if (activeStep === 2)
      return (
        form.aadhaar.length === 12 &&
        otpSent &&
        form.username &&
        form.password
      );
    return false;
  };

  const sendOtp = () => {
    if (form.aadhaar.length !== 12) return;
    setOtpSent(true);
    alert("OTP sent (simulated)");
  };

  const registerFarmer = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/farmer/register",
        form
      );

      // ✅ AUTO GO TO LAND PAGE
      navigate(`/land?farmerId=${form.farmerId}`);
    } catch (err) {
      console.error(err);
      alert("Registration failed");
    }
  };

  return (
    <div className="register-layout">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <h3>FMS</h3>
        <ul>
          <li onClick={() => navigate("/")}>Home</li>
          <li className="active">Farmer Registration</li>
          <li onClick={() => navigate("/admin")}>Admin Dashboard</li>
        </ul>
      </aside>

      <div className="image-panel">
        <img src="/register-bg.jpg" alt="Register" />
      </div>

      <div className="form-panel">
        <Card className="form-card">
          <CardContent>

            <div className="lang-toggle">
              <Typography variant="h5">{TEXT[lang].title}</Typography>
              <Switch
                checked={lang === "kn"}
                onChange={() => setLang(lang === "en" ? "kn" : "en")}
              />
            </div>

            <Stepper activeStep={activeStep} alternativeLabel sx={{ mt: 2 }}>
              {steps.map(s => (
                <Step key={s}><StepLabel>{s}</StepLabel></Step>
              ))}
            </Stepper>

            {/* STEP 1 */}
            {activeStep === 0 && (
              <>
                <TextField
                  fullWidth
                  label="Farmer ID"
                  value={form.farmerId}
                  disabled
                  margin="normal"
                />
                <TextField
                  fullWidth
                  label={TEXT[lang].name}
                  margin="normal"
                  onChange={e => setForm({ ...form, name: e.target.value })}
                />
                <TextField
                  fullWidth
                  type="number"
                  label={TEXT[lang].age}
                  margin="normal"
                  onChange={e => setForm({ ...form, age: e.target.value })}
                />

                <Button component="label" sx={{ mt: 1 }}>
                  {TEXT[lang].upload}
                  <input hidden type="file" />
                </Button>
              </>
            )}

            {/* STEP 2 */}
            {activeStep === 1 && (
              <>
                <TextField
                  select
                  fullWidth
                  label={TEXT[lang].district}
                  margin="normal"
                  value={form.district}
                  onChange={e =>
                    setForm({ ...form, district: e.target.value, taluk: "", village: "" })
                  }
                >
                  {Object.keys(locationData).map(d => (
                    <MenuItem key={d} value={d}>{d}</MenuItem>
                  ))}
                </TextField>

                <TextField
                  select
                  fullWidth
                  label={TEXT[lang].taluk}
                  margin="normal"
                  value={form.taluk}
                  disabled={!form.district}
                  onChange={e =>
                    setForm({ ...form, taluk: e.target.value, village: "" })
                  }
                >
                  {form.district &&
                    Object.keys(locationData[form.district]).map(t => (
                      <MenuItem key={t} value={t}>{t}</MenuItem>
                    ))}
                </TextField>

                <TextField
                  select
                  fullWidth
                  label={TEXT[lang].village}
                  margin="normal"
                  value={form.village}
                  disabled={!form.taluk}
                  onChange={e =>
                    setForm({ ...form, village: e.target.value })
                  }
                >
                  {form.district &&
                    form.taluk &&
                    locationData[form.district][form.taluk].map(v => (
                      <MenuItem key={v} value={v}>{v}</MenuItem>
                    ))}
                </TextField>
              </>
            )}

            {/* STEP 3 */}
            {activeStep === 2 && (
              <>
                <TextField
                  fullWidth
                  label={TEXT[lang].aadhaar}
                  margin="normal"
                  inputProps={{ maxLength: 12 }}
                  onChange={e => setForm({ ...form, aadhaar: e.target.value })}
                />

                {!otpSent && (
                  <Button fullWidth onClick={sendOtp}>
                    {TEXT[lang].sendOtp}
                  </Button>
                )}

                <TextField
                  fullWidth
                  label={TEXT[lang].username}
                  margin="normal"
                  onChange={e => setForm({ ...form, username: e.target.value })}
                />
                <TextField
                  fullWidth
                  type="password"
                  label={TEXT[lang].password}
                  margin="normal"
                  onChange={e => setForm({ ...form, password: e.target.value })}
                />
              </>
            )}

            <Button
              fullWidth
              variant="contained"
              sx={{ mt: 2 }}
              disabled={!stepValid()}
              onClick={() =>
                activeStep === steps.length - 1
                  ? registerFarmer()
                  : setActiveStep(activeStep + 1)
              }
            >
              {activeStep === steps.length - 1 ? TEXT[lang].register : TEXT[lang].next}
            </Button>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}
