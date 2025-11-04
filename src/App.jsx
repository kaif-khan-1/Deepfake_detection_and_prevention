import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PremiumNavbar from "./components/PremiumNavbar";
import Home from "./pages/Home";
import DetectionPage from "./pages/DetectionPage";
import AnalysisResults from "./pages/AnalysisResults";
import About from "./pages/About";
import Detection from "./pages/Detection";
import Watermark from "./pages/Watermark";
import Dashboard from "./pages/Dashboard";
import React from "react";
import { Toaster } from "react-hot-toast";
import "./App.css";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
        <PremiumNavbar />
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: 'linear-gradient(135deg, rgba(16, 16, 31, 0.95), rgba(10, 10, 15, 0.95))',
              color: '#fff',
              fontWeight: '500',
              border: '1px solid rgba(0, 212, 255, 0.2)',
              borderRadius: '12px',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
            }
          }}
        />
        <main className="flex-grow premium-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/detector" element={<DetectionPage />} />
            <Route path="/analyze" element={<AnalysisResults />} />
            <Route path="/about" element={<About />} />
            <Route path="/database" element={<Dashboard />} />
            <Route path="/detection" element={<Detection />} />
            <Route path="/watermark" element={<Watermark />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
