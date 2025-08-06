import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MainHome() {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null);

  const buttonData = [
    { label: "🔮 Predict Weather", route: "/predict" },
    { label: "🚨 Report Incident", route: "/report" },
    { label: "🏥 NGO Help", route: "/ngo" },
    { label: "💬 ChatBox", route: "/chatbox" },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>🌤️ Weather & Safety Dashboard</h1>
      <div style={styles.buttonGroup}>
        {buttonData.map((btn, index) => (
          <button
            key={index}
            onClick={() => navigate(btn.route)}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
            style={{
              ...styles.button,
              ...(hovered === index ? styles.buttonHover : {}),
            }}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f5f7fa, #c3e0e5)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "2rem",
    fontFamily: "'Segoe UI', sans-serif",
  },
  header: {
    fontSize: "2.8rem",
    fontWeight: "600",
    color: "#2c3e50",
    marginBottom: "3rem",
    textAlign: "center",
  },
  buttonGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "1.2rem",
    width: "100%",
    maxWidth: "320px",
  },
  button: {
    padding: "1rem",
    fontSize: "1.1rem",
    borderRadius: "14px",
    border: "none",
    backgroundColor: "#4CAF50",
    color: "#fff",
    cursor: "pointer",
    transition: "all 0.25s ease-in-out",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    width: "100%",
    letterSpacing: "0.5px",
  },
  buttonHover: {
    backgroundColor: "#388e3c",
    transform: "translateY(-2px) scale(1.02)",
    boxShadow: "0 6px 16px rgba(0, 0, 0, 0.15)",
  },
};
