import React, { useState } from "react";
import WeatherMap from "./components/WeatherMap";
import axios from "axios";

export default function Home() {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState(null);

  const handleLocation = async ({ lat, lng }) => {
    setLoading(true);
    setPrediction(null);
    setLocation({ lat, lng });

    try {
      const backendURL = process.env.REACT_APP_BACKEND_URL || "http://localhost:5000";
      const backendRes = await axios.post(`${backendURL}/predict`, {
        latitude: lat,
        longitude: lng,
      });

      const resData = backendRes.data;
      if (resData && resData.event !== undefined && resData.temperature !== undefined) {
        setPrediction(resData);
      } else {
        alert("Prediction data is incomplete or invalid.");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Something went wrong while fetching the prediction.");
    }

    setLoading(false);
  };

  const handleReset = () => {
    setPrediction(null);
    setLocation(null);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f5f7fa, #c3e0e5)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-start",
      alignItems: "left",
      padding: "2rem",
      fontFamily: "'Segoe UI', sans-serif",
    }}>
      <style>{`
        .predict-btn {
          margin-top: 1rem;
          padding: 0.5rem 1.5rem;
          font-size: 1rem;
          font-weight: 600;
          color: #fff;
          background-color: #4caf50;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          box-shadow: 0 4px 8px rgba(98, 192, 101, 0.4);
          transition: background-color 0.3s ease, transform 0.2s ease;
        }
        .predict-btn:hover {
          background-color:rgb(101, 185, 105);
          transform: translateY(-2px);
        }
      `}</style>

      <h2>🌍 Select Your Location</h2>
      <WeatherMap onLocationSelect={handleLocation} />
      {loading && <p>⏳ Loading prediction...</p>}

      {prediction && (
        <div className="results">
          <h3>📍 Latitude: {location.lat}, Longitude: {location.lng}</h3>
          <h3>🌩️ Event: {prediction.event}</h3>
          <h3>🌡️ Temperature: {prediction.temperature}°C</h3>
          <button onClick={handleReset} className="predict-btn">
            🔄 Reset
          </button>
        </div>
      )}
    </div>
  );
}
