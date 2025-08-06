import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainHome from "./pages/MainHome";
import Home from "./pages/Home";
import ReportIncident from "./pages/ReportIncident";
import NGOPage from "./pages/NGOPage"; // 👈 new import
import ChatBox from "./pages/ChatBox";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainHome />} />
        <Route path="/predict" element={<Home />} />
        <Route path="/report" element={<ReportIncident />} />
        <Route path="/ngo" element={<NGOPage />} />
        <Route path="*" element={<div>404 - Not Found</div>} />
        <Route path="/chatbox" element={<ChatBox />} />
      </Routes>
    </Router>
  );
}



