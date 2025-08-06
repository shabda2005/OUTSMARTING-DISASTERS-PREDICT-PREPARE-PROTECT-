import React, { useEffect, useState } from "react";
import NGOForm from "./components/NGOForm";
import NGOList from "./components/NGOList";

export default function NGOPage() {
  const [ngos, setNgos] = useState(() => {
    const stored = localStorage.getItem("ngos");
    return stored ? JSON.parse(stored) : [];
  });

  const [reports, setReports] = useState(() => {
    const stored = localStorage.getItem("incidents");
    return stored ? JSON.parse(stored) : [];
  });

  const handleAddNGO = (ngo) => {
    const updated = [...ngos, ngo];
    setNgos(updated);
    localStorage.setItem("ngos", JSON.stringify(updated));
  };

  const handleEditNGO = (index, updatedNGO) => {
    const updated = [...ngos];
    updated[index] = updatedNGO;
    setNgos(updated);
    localStorage.setItem("ngos", JSON.stringify(updated));
  };

  const handleDeleteNGO = (index) => {
    const updated = [...ngos];
    updated.splice(index, 1);
    setNgos(updated);
    localStorage.setItem("ngos", JSON.stringify(updated));
  };

  const handleMarkSolved = (id) => {
    setReports((prev) =>
      prev.map((report) =>
        report.id === id ? { ...report, isSolving: true } : report
      )
    );

    setTimeout(() => {
      const updated = reports.filter((r) => r.id !== id);
      setReports(updated);
      localStorage.setItem("incidents", JSON.stringify(updated));
    }, 500);
  };

  useEffect(() => {
    const handleStorageChange = () => {
      const stored = localStorage.getItem("incidents");
      setReports(stored ? JSON.parse(stored) : []);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <>
      <style>{`
      body {
      margin: 0;
      padding: 0;
      background: linear-gradient(135deg, #dff6ff, #b0e0e6);
    }
        .ngo-page-container {
          padding: 2rem;
          max-width: 1000px;
          margin: 3rem auto;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: #fdfdfd;
          border-radius: 16px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
        }

        .ngo-page-header {
          font-size: 2.5rem;
          font-weight: 700;
          color: #34495e;
          text-align: center;
          margin-bottom: 2.5rem;
          text-shadow: 1px 1px 3px rgba(0,0,0,0.04);
        }

        .incident-item {
          padding: 1rem;
          background: #ffffff;
          border: 1px solid #ddd;
          border-radius: 10px;
          margin-bottom: 1.2rem;
          box-shadow: 0 2px 6px rgba(0,0,0,0.04);
          transition: opacity 0.5s ease, transform 0.5s ease;
        }

        .incident-solving {
          opacity: 0;
          transform: translateX(100px);
        }

        .solve-button {
          margin-top: 0.7rem;
          padding: 0.5rem 1.2rem;
          background: #27ae60;
          color: white;
          border: none;
          border-radius: 6px;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.3s;
        }

        .solve-button:hover {
          background: #1e8449;
        }

        .ngo-page-divider {
          border: none;
          border-top: 1px solid #e6e6e6;
          margin: 3rem 0;
        }

        .incident-image {
          max-width: 100%;
          border-radius: 8px;
          margin-top: 0.5rem;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }
      `}</style>

      <div className="ngo-page-container">
        <h2 className="ngo-page-header">🌐 Disaster Relief Coordination Hub</h2>

        <NGOForm onAddNGO={handleAddNGO} />
        <NGOList ngos={ngos} onEditNGO={handleEditNGO} onDeleteNGO={handleDeleteNGO} />

        <hr className="ngo-page-divider" />

        <h3 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "#2c3e50" }}>🛡️ Reported Incidents</h3>
        {reports.length > 0 ? (
          reports.map((report) => (
            <div
              key={report.id}
              className={`incident-item ${report.isSolving ? 'incident-solving' : ''}`}
            >
              <p><strong>Description:</strong> {report.description}</p>
              <p><strong>Latitude:</strong> {report.latitude}</p>
              <p><strong>Longitude:</strong> {report.longitude}</p>

              {report.image && (
                <img
                  src={report.image}
                  alt="incident"
                  className="incident-image"
                />
              )}
              <button
                className="solve-button"
                onClick={() => handleMarkSolved(report.id)}
              >
                ✅ Solved
              </button>
            </div>
          ))
        ) : (
          <p>No active incidents currently.</p>
        )}
      </div>
    </>
  );
}
