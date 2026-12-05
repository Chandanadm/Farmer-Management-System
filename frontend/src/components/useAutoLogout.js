import { useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

export default function useAutoLogout() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const decoded = jwtDecode(token);
    const expiryTime = decoded.exp * 1000;
    const timeout = expiryTime - Date.now();

    const timer = setTimeout(() => {
      localStorage.clear();
      alert("Session expired. Please login again.");
      navigate("/login");
    }, timeout);

    return () => clearTimeout(timer);
  }, [navigate]);
}
