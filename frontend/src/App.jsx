import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./layouts/Sidebar.jsx";
import TopNav from "./layouts/TopNav.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Scanner from "./pages/Scanner.jsx";
import Upload from "./pages/Upload.jsx";
import RedactionStudio from "./pages/RedactionStudio.jsx";
import Analytics from "./pages/Analytics.jsx";
import AuditCenter from "./pages/AuditCenter.jsx";
import PrivacyCenter from "./pages/PrivacyCenter.jsx";
import Settings from "./pages/Settings.jsx";

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-900 text-gray-100">
        <Sidebar />
        <div className="flex flex-col flex-1">
          <TopNav />
          <main className="flex-1 overflow-auto p-4">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/scanner" element={<Scanner />} />
              <Route path="/upload" element={<Upload />} />
              <Route path="/redaction" element={<RedactionStudio />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/audit" element={<AuditCenter />} />
              <Route path="/privacy" element={<PrivacyCenter />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
