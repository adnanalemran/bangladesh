// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./components/HomePage";
import HistoricalPage from "./components/HistoricalPage";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="global-navbar">
          <div className="navbar-container">
            <a href="/" className="brand-logo">
              <span className="brand-symbol">🇧🇩</span>
              <div className="brand-text">
                <span className="brand-title">বাংলাদেশের ইতিহাস</span>
                <span className="brand-subtitle">ডিজিটাল এনসাইক্লোপিডিয়া</span>
              </div>
            </a>
            <div className="navbar-links">
              <a href="/#prachin" className="nav-item">প্রাচীন</a>
              <a href="/#modhojugio" className="nav-item">মধ্যযুগ</a>
              <a href="/#prarombhik-adhunik" className="nav-item">প্রারম্ভিক আধুনিক</a>
              <a href="/#adhunik" className="nav-item">আধুনিক</a>
              <a href="/#somoshamoyik" className="nav-item">সমসাময়িক</a>
            </div>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/history/:slug" element={<HistoricalPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
