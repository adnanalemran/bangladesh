// src/components/ArchaeologicalSitesExplorer.jsx
// প্রত্নতাত্ত্বিক সাইট অনুসন্ধানকারী ইন্টারেক্টিভ কম্পোনেন্ট

import { useState } from "react";

export default function ArchaeologicalSitesExplorer({ sites }) {
  const [selectedSiteIndex, setSelectedSiteIndex] = useState(0);
  const currentSite = sites[selectedSiteIndex] || sites[0];

  return (
    <div className="sites-explorer">
      <div className="sites-tabs" role="tablist" aria-label="প্রত্নতাত্ত্বিক সাইটসমূহ">
        {sites.map((site, idx) => (
          <button
            key={site.nameEn}
            role="tab"
            aria-selected={idx === selectedSiteIndex}
            className={"site-tab-btn" + (idx === selectedSiteIndex ? " is-active" : "")}
            onClick={() => setSelectedSiteIndex(idx)}
          >
            <span className="site-tab-pin">📍</span>
            <span className="site-tab-text">{site.nameBn}</span>
          </button>
        ))}
      </div>

      <div className="site-detail-card" role="tabpanel">
        <div className="site-detail-header">
          <div>
            <h4 className="site-detail-title">{currentSite.nameBn}</h4>
            <span className="site-detail-en">{currentSite.nameEn}</span>
          </div>
          <div className="site-coords-badge">
            <span className="coord-icon">🌐</span> {currentSite.coordinates}
          </div>
        </div>

        <div className="site-meta-grid">
          <div className="site-meta-item">
            <span className="meta-label">অবস্থান / জেলা</span>
            <span className="meta-val">{currentSite.location}</span>
          </div>
          <div className="site-meta-item">
            <span className="meta-label">আনুমানিক কালস্তর</span>
            <span className="meta-val">{currentSite.period}</span>
          </div>
          <div className="site-meta-item">
            <span className="meta-label">ভূতাত্ত্বিক রূপরেখা</span>
            <span className="meta-val">{currentSite.geology}</span>
          </div>
          <div className="site-meta-item">
            <span className="meta-label">প্রধান আবিষ্কারক ও গবেষক</span>
            <span className="meta-val">{currentSite.discoverer}</span>
          </div>
        </div>

        <div className="site-findings-box">
          <h5 className="findings-title">প্রাপ্ত প্রত্ননিদর্শন ও হাতিয়ারের বিবরণ:</h5>
          <p className="findings-desc">{currentSite.findings}</p>
        </div>
      </div>
    </div>
  );
}
