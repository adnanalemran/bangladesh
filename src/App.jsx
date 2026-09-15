import { useMemo, useState } from "react";
import timelineData from "./data/timelineData";
import EraSection from "./components/EraSection";
import "./App.css";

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

export default function App() {
  const [query, setQuery] = useState("");

  const filteredEras = useMemo(() => filterEras(timelineData, query), [query]);
  const totalCount = useMemo(
    () => timelineData.reduce((sum, era) => sum + era.items.length, 0),
    []
  );

  return (
    <div className="app">
      <header className="hero">
        <p className="hero-kicker">বাংলাদেশের ইতিহাস ও সময়রেখা</p>
        <h1 className="hero-title">বাংলাদেশের ইতিহাস</h1>
        <p className="hero-sub">
          প্রস্তরযুগ থেকে বর্তমান পর্যন্ত — রাজবংশ, রাজ্য, আন্দোলন ও ঘটনাপ্রবাহের সম্পূর্ণ সময়রেখা
        </p>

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
            placeholder="যুগ, রাজবংশ বা ঘটনা খুঁজুন…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button className="search-clear" onClick={() => setQuery("")} aria-label="মুছুন">
              ×
            </button>
          )}
        </div>

        <nav className="era-nav" aria-label="যুগ নির্বাচন">
          {timelineData.map((era) => (
            <a key={era.id} href={`#${era.id}`} className="era-chip">
              {era.title}
            </a>
          ))}
        </nav>
      </header>

      <main className="timeline">
        {filteredEras.length === 0 && (
          <p className="no-results">"{query}" এর জন্য কিছু পাওয়া যায়নি।</p>
        )}
        {filteredEras.map((era, i) => (
          <EraSection key={era.id} era={era} index={i} query={query} forceOpen={!!query} />
        ))}
      </main>

      <footer className="footer">
        <p>
          মোট {totalCount}টি ঘটনা/রাজবংশ &middot; প্রাচীন থেকে সমসাময়িক কাল পর্যন্ত
        </p>
      </footer>
    </div>
  );
}
