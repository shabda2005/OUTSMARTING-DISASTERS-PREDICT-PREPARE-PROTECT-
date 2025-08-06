// IncidentReport.js
import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl:   'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png'
});

const IncidentReport = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [description, setDescription] = useState('');
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [image, setImage] = useState(null);

  const LocationMarker = () => {
    useMapEvents({
      click(e) {
        setSelectedLocation(e.latlng);
      },
    });
    return selectedLocation
      ? <Marker position={selectedLocation} />
      : null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedLocation) {
      alert("Please select a location on the map.");
      return;
    }
    if (!name.trim() || !phone.trim()) {
      alert("Please enter your name and phone number.");
      return;
    }

    const newIncident = {
      id: Date.now(),
      name,
      phone,
      description,
      latitude: selectedLocation.lat,
      longitude: selectedLocation.lng,
      image: image ? URL.createObjectURL(image) : null,
      timestamp: new Date().toISOString(),
    };

    const existing = JSON.parse(localStorage.getItem("incidents")) || [];
    const updated = [...existing, newIncident];
    localStorage.setItem("incidents", JSON.stringify(updated));

    // 🔗 Send incident to backend API (incident_api.py)
    fetch('http://localhost:5002/save-incident', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newIncident),
    })
    .then(res => res.json())
    .then(data => {
      console.log("Incident saved to backend:", data);
    })
    .catch(err => {
      console.error("Error sending incident to backend:", err);
    });

    alert("🚨 Incident reported successfully!");

    // Clear form
    setName('');
    setPhone('');
    setDescription('');
    setSelectedLocation(null);
    setImage(null);
  };

  const handleFileChange = (e) => setImage(e.target.files[0]);

  return (
    <div style={styles.background}>
      <style>{`
        .incident-report-container {
          max-width: 800px;
          margin: 3rem auto;
          padding: 2rem;
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .incident-report-container h2 {
          text-align: center;
          font-size: 2rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 1.5rem;
        }
        .incident-report-container form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .incident-report-container label {
          font-size: 1rem;
          font-weight: 500;
          color: #34495e;
        }
        .incident-report-container textarea {
          width: 100%;
          min-height: 120px;
          padding: 0.75rem 1rem;
          font-size: 1rem;
          border: 1px solid #ccc;
          border-radius: 8px;
          resize: vertical;
          transition: border-color 0.2s ease;
        }
        .incident-report-container textarea:focus {
          border-color: #4caf50;
          outline: none;
        }
        .incident-report-container .leaflet-container {
          border-radius: 8px;
          box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.1);
        }
        .incident-report-container input[type="file"] {
          font-size: 0.95rem;
          color: #555;
        }
        .incident-report-container input[type="file"]::-webkit-file-upload-button {
          padding: 0.5rem 1rem;
          border: 1px solid #4caf50;
          border-radius: 6px;
          background-color: #4caf50;
          color: #fff;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }
        .incident-report-container input[type="file"]::-webkit-file-upload-button:hover {
          background-color: #388e3c;
        }
        .incident-report-container .report-button {
          align-self: center;
          padding: 0.75rem 2rem;
          font-size: 1.1rem;
          font-weight: 500;
          color: #fff;
          background-color: #e74c3c;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          transition: background-color 0.2s ease, transform 0.2s ease;
        }
        .incident-report-container .report-button:hover {
          background-color: #c0392b;
          transform: translateY(-2px);
        }
        /* Added styles for new input fields */
        .incident-report-container input[type="text"],
        .incident-report-container input[type="tel"] {
          width: 100%;
          padding: 0.75rem 1rem;
          font-size: 1rem;
          border: 1px solid #ccc;
          border-radius: 8px;
          transition: border-color 0.2s ease;
        }
        .incident-report-container input[type="text"]:focus,
        .incident-report-container input[type="tel"]:focus {
          border-color: #4caf50;
          outline: none;
        }
      `}</style>

      <div className="incident-report-container">
        <h2>Report an Incident</h2>
        <form onSubmit={handleSubmit}>
          <label>Name:</label>
          <input 
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            required
          />

          <label>Phone Number:</label>
          <input 
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter your phone number"
            required
          />

          <label>Incident Description:</label>
          <textarea 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the incident..."
            required
          />

          <label>Select Incident Location:</label>
          <MapContainer 
            center={[20, 78]} 
            zoom={5} 
            style={{ height: "300px", width: "100%" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; OpenStreetMap contributors'
            />
            <LocationMarker />
          </MapContainer>

          <label>Upload Image (Optional):</label>
          <input 
            type="file" 
            accept="image/*" 
            onChange={handleFileChange} 
          />

          <button type="submit" className="report-button">
            Submit Report
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  background: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f5f7fa, #c3e0e5)",
    padding: "2rem",
  },
};

export default IncidentReport;
