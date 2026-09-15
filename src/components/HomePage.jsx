// src/components/HomePage.jsx
// মূল পাতা: বাংলাদেশের ইতিহাস সময়রেখা ও এনসাইক্লোপিডিয়া পোর্টাল

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import timelineData from "../data/timelineData";
import EraSection from "./EraSection";

function matches(text, query) {
  return text.toLowerCase().includes(query.toLowerCase());
}

function filterEras(eras, query) {
  if (!query.trim()) return eras;
  return eras
    .map((era) => {
      const items = era.items
        .map((item) => {
          const childMatches = (item.children || []).filter((c) => matches(c.name, query));
          const selfMatches = matches(item.name, query);
          if (!selfMatches && childMatches.length === 0) return null;
          return {
            ...item,
            children: item.children,
            _matched: true,
          };
        })
        .filter(Boolean);
      return { ...era, items };
    })
    .filter((era) => era.items.length > 0);
}

export default function HomePage() {
  const [query, setQuery] = useState("");

  const filteredEras = useMemo(() => filterEras(timelineData, query), [query]);
  const totalCount = useMemo(
    () => timelineData.reduce((sum, era) => sum + era.items.length, 0),
    []
  );

  return (
    <div className="home-page">
      <header className="hero">
        <div className="hero-top-badge">
          <span className="sparkle">🏛️</span> ডিজিটাল এনসাইক্লোপিডিয়া ও ঐতিহাসিক গবেষণা পোর্টাল
        </div>
        <h1 className="hero-title">বাংলাদেশের ইতিহাস</h1>
        <p className="hero-sub">
          প্রস্তরযুগ ও আদিম বসতি থেকে আধুনিক বাংলাদেশ — রাজবংশ, সভ্যতা, স্বাধীনতা সংগ্রাম ও ঘটনাপ্রবাহের পূর্ণাঙ্গ প্রামাণ্য সময়রেখা
        </p>

        {/* ফিচারড স্পটলাইট কার্ড (নব্যপ্রস্তর যুগ) */}
        <div className="featured-topic-banner">
          <div className="featured-badge">✨ সাম্প্রতিক প্রকাশিত বিশেষ গবেষণা পাতা</div>
          <div className="featured-inner">
            <div className="featured-info">
              <span className="featured-era">প্রাচীন যুগ &bull; ৭৬০০ – ৩৩০০ খ্রিস্টপূর্বাব্দ</span>
              <h2 className="featured-title">নব্যপ্রস্তর যুগ (Neolithic Age in Bengal)</h2>
              <p className="featured-desc">
                খাদ্য সংগ্রহকারী শিকারি অবস্থা থেকে বাংলায় প্রথম স্থায়ী কৃষি, মৃৎশিল্প ও লালমাই-চুনারুঘাটের জীবাশ্ম-কাষ্ঠের কুঠার সংস্কৃতির সম্পূর্ণ এনসাইক্লোপিডিক বিবরণ।
              </p>
            </div>
            <Link to="/history/neolithic-bengal" className="featured-cta">
              পূর্ণাঙ্গ পৃষ্ঠা পড়ুন &rarr;
            </Link>
          </div>
        </div>

        {/* অনুসন্ধান বক্স */}
        <div className="search-box">
          <svg className="search-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path
              fill="currentColor"
              d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.7.7l.27.28v.79l5 5L20.49 19zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14"
            />
          </svg>
          <input
            type="text"
            inputMode="search"
            placeholder="যুগ, রাজবংশ বা ঘটনা খুঁজুন (যেমন: নব্যপ্রস্তর, পাল, সেন, মুক্তিযুদ্ধ)…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button className="search-clear" onClick={() => setQuery("")} aria-label="মুছুন">
              ×
            </button>
          )}
        </div>

        {/* যুগ নির্বাচন নেভিগেশন */}
        <nav className="era-nav" aria-label="যুগ নির্বাচন">
          {timelineData.map((era) => (
            <a key={era.id} href={`#${era.id}`} className="era-chip">
              <span className="chip-title">{era.title}</span>
              <span className="chip-sub">{era.subtitle}</span>
            </a>
          ))}
        </nav>
      </header>

      {/* সময়রেখা তালিকা */}
      <main className="timeline">
        {filteredEras.length === 0 && (
          <div className="no-results-card">
            <p className="no-results">"{query}" এর সাথে মিল থাকা কোনো ঐতিহাসিক অধ্যায় পাওয়া যায়নি।</p>
            <button onClick={() => setQuery("")} className="btn-secondary">
              অনুসন্ধান খালি করুন
            </button>
          </div>
        )}
        {filteredEras.map((era, i) => (
          <EraSection key={era.id} era={era} index={i} query={query} forceOpen={!!query} />
        ))}
      </main>

      <footer className="footer">
        <div className="footer-stats">
          <span>মোট <strong>{totalCount}টি</strong> ঐতিহাসিক অধ্যায় ও ঘটনাপ্রবাহ</span>
          <span className="dot-sep">&bull;</span>
          <span>প্রাচীন নব্যপ্রস্তর যুগ থেকে সমসাময়িক কাল পর্যন্ত</span>
        </div>
        <p className="footer-copy">
          গবেষণাধর্মী ডিজিটাল ইতিহাস উদ্যোগ &bull; তথ্যসূত্র: বাংলাপিডিয়া, প্রত্নতত্ত্ব অধিদপ্তর, কেমব্রিজ আর্কিওলজি ও জাতীয় আর্কাইভস
        </p>
      </footer>
    </div>
  );
}
