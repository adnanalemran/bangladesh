// src/components/HistoricalPage.jsx
// পৃথক ঐতিহাসিক বিষয়ের স্বয়ংসম্পূর্ণ এনসাইক্লোপিডিক পেজ টেমপ্লেট

import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getPageBySlug } from "../data/pages";
import ArchaeologicalSitesExplorer from "./ArchaeologicalSitesExplorer";

// Helper to render prose paragraphs safely from string, array, or { heading, paragraphs } object
const renderProse = (section) => {
  if (!section) return null;
  if (Array.isArray(section)) {
    return section.map((p, i) => <p key={i}>{p}</p>);
  }
  if (typeof section === "string") {
    return <p>{section}</p>;
  }
  if (section.paragraphs && Array.isArray(section.paragraphs)) {
    return section.paragraphs.map((p, i) => <p key={i}>{p}</p>);
  }
  if (typeof section === "object") {
    const labelMap = {
      stateStructure: "রাষ্ট্রকাঠামো",
      administration: "প্রশাসন ও আমলাতন্ত্র",
      socialHierarchy: "সামাজিক স্তরবিন্যাস",
      justiceTaxation: "বিচার ও করব্যবস্থা",
      coreRegion: "প্রধান অঞ্চল",
      riverSystems: "নদী ও জলপথ",
      capital: "রাজধানী",
      borders: "সীমানা",
      strategicPasses: "কৌশলগত সংযোগ",
      dailyLife: "দৈনন্দিন জীবন",
      languages: "ভাষা ও লিপি",
      urbanization: "নগরায়ণ",
      artsCrafts: "শিল্প ও কারিগরি",
      currencySystem: "মুদ্রা ব্যবস্থা",
      agriculture: "কৃষি ও সেচ",
      tradeRoutes: "বাণিজ্য পথ",
      manufacturing: "উৎপাদন শিল্প",
      predominantFaiths: "প্রধান ধর্মবিশ্বাস",
      statePatronage: "রাষ্ট্রীয় পৃষ্ঠপোষকতা",
      philosophicalTraditions: "দার্শনিক ঐতিহ্য",
      standingArmy: "স্থায়ী সেনাবাহিনী",
      navalForces: "নৌবাহিনী ও জলপথ",
      fortifications: "দুর্গ ও পরিখা",
      weaponsTactics: "অস্ত্র ও রণকৌশল",
      internalCauses: "অভ্যন্তরীণ কারণ",
      externalThreats: "বহিঃশত্রু ও সংকট",
      decisiveCollapse: "চূড়ান্ত পতন",
      aftermath: "পরবর্তী রূপান্তর",
      historicalSignificance: "ঐতিহাসিক তাৎপর্য",
      administrativePrecedent: "প্রশাসনিক উত্তরাধিকার",
      culturalInheritance: "সাংস্কৃতিক উত্তরাধিকার"
    };
    return Object.entries(section).map(([k, val], i) => {
      const label = labelMap[k] || k.replace(/([A-Z])/g, " $1").trim();
      return (
        <div key={i} className="prose-subblock" style={{ marginBottom: "1rem" }}>
          <strong className="prose-subhead" style={{ color: "var(--accent-gold, #d4af37)", display: "block", marginBottom: "0.25rem" }}>
            🔹 {label}:
          </strong>
          <span>{typeof val === "string" ? val : JSON.stringify(val)}</span>
        </div>
      );
    });
  }
  return <p>{String(section)}</p>;
};

const getHeading = (section, defaultHeading) => {
  if (section && typeof section === "object" && section.heading) {
    return section.heading;
  }
  return defaultHeading;
};

export default function HistoricalPage() {
  const { slug } = useParams();
  const pageData = getPageBySlug(slug);
  const [activeToc, setActiveToc] = useState("overview");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (pageData?.metadata?.seoTitle) {
      document.title = pageData.metadata.seoTitle;
    }
  }, [slug, pageData]);

  if (!pageData) {
    return (
      <div className="page-not-found">
        <div className="not-found-card">
          <h2>ঐতিহাসিক পৃষ্ঠাটি প্রস্তুত হচ্ছে</h2>
          <p>এই ঐতিহাসিক সময়ের জন্য বিস্তারিত প্রামাণ্য নথি ও পৃষ্ঠা প্রক্রিয়াধীন রয়েছে।</p>
          <Link to="/" className="btn-primary">
            ← মূল সময়রেখায় ফিরে যান
          </Link>
        </div>
      </div>
    );
  }

  const tocItems = [
    { id: "overview", label: "১. সাধারণ পরিচিতি" },
    { id: "quick-facts", label: "২. দ্রুত তথ্য (Quick Facts)" },
    { id: "historical-background", label: "৩. ঐতিহাসিক পটভূমি" },
    { id: "origin", label: "৪. উৎপত্তি ও প্রযুক্তিগত বিকাশ" },
    { id: "timeline", label: "৫. কালানুক্রমিক সময়রেখা" },
    { id: "key-figures", label: "৬. গবেষক ও গুরুত্বপূর্ণ ব্যক্তিত্ব" },
    { id: "political-social", label: "৭. রাজনৈতিক ও সামাজিক কাঠামো" },
    { id: "geography", label: "৮. ভূগোল ও ভূপ্রকৃতি" },
    { id: "society-culture", label: "৯. সমাজ ও সংস্কৃতি" },
    { id: "economy", label: "১০. অর্থনীতি ও উৎপাদন" },
    { id: "religion", label: "১১. ধর্মবিশ্বাস ও দর্শন" },
    { id: "military", label: "১২. প্রতিরক্ষা ও আত্মরক্ষা" },
    { id: "major-events", label: "১৩. প্রধান মাইলফলকসমূহ" },
    { id: "decline", label: "১৪. রূপান্তর ও পরিসমাপ্তি" },
    { id: "legacy", label: "১৫. ঐতিহাসিক উত্তরাধিকার" },
    { id: "archaeological-evidence", label: "১৬. প্রত্নতাত্ত্বিক প্রমাণ ও সাইট" },
    { id: "scholarly-debates", label: "১৭. ইতিহাসবিদদের বিতর্ক ও ভিন্নমত" },
    { id: "sources-section", label: "১৮. প্রাথমিক ও মাধ্যমিক উৎস" },
    { id: "further-reading", label: "১৯. আরও গভীর পাঠ" },
    { id: "related-topics", label: "২০. সম্পর্কিত বিষয়সমূহ" },
    { id: "metadata-preview", label: "২১. পৃষ্ঠা মেটাডেটা (SEO)" },
    { id: "source-transparency", label: "২২. গবেষণার সত্যতা ও উৎস সারণী" }
  ];

  const handleCopyCitation = () => {
    const citation = `বাংলাদেশ ইতিহাস ডিজিটাল এনসাইক্লোপিডিয়া। "${pageData.titleBn} (${pageData.titleEn})"। সংগৃহীত: ১৫ সেপ্টেম্বর ২০২৬, URL: ${window.location.href}`;
    navigator.clipboard.writeText(citation);
    alert("উদ্ধৃতি ক্লিপবোর্ডে কপি করা হয়েছে!");
  };

  return (
    <article className="historical-page">
      {/* ব্রেডক্রাম্ব ও নেভিগেশন বার */}
      <nav className="page-breadcrumbs" aria-label="Breadcrumbs">
        <div className="breadcrumbs-container">
          <Link to="/" className="breadcrumb-link">
            সময়রেখা হোম
          </Link>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-current">{pageData.category}</span>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-active">{pageData.titleBn}</span>
        </div>
        <div className="page-actions">
          <button onClick={handleCopyCitation} className="action-btn" title="উদ্ধৃতি কপি করুন">
            📋 উদ্ধৃতি কপি
          </button>
          <button onClick={() => window.print()} className="action-btn" title="মুদ্রণ করুন">
            🖨️ প্রিন্ট
          </button>
        </div>
      </nav>

      {/* ১. শীর্ষ / হিরো সেকশন (Hero Section) */}
      <header className="page-hero">
        <div className="hero-content">
          <div className="hero-badge-row">
            <span className="hero-category-pill">{pageData.category}</span>
            <span className="hero-period-pill">{pageData.dates?.timelineDisplay}</span>
          </div>

          <h1 className="page-title-bn">{pageData.titleBn}</h1>
          <h2 className="page-title-en">{pageData.titleEn}</h2>

          <blockquote className="hero-lead-quote">
            "{pageData.subtitle}"
          </blockquote>

          {pageData.dates?.macroSouthAsia && (
            <div className="hero-dates-card">
              <div className="date-item">
                <span className="date-label">উপমহাদেশীয় কালপঞ্জি:</span>
                <span className="date-val">{pageData.dates.macroSouthAsia}</span>
              </div>
              <div className="date-item">
                <span className="date-label">বাংলা আঞ্চলিক স্তর:</span>
                <span className="date-val">{pageData.dates.regionalBengal}</span>
              </div>
            </div>
          )}
        </div>

        {/* হিরো ইমেজ কার্ড */}
        <figure className="hero-image-box">
          <img
            src={pageData.hero?.image}
            alt={pageData.metadata?.imageAltText || pageData.titleBn}
            className="hero-main-image"
            loading="eager"
          />
          <figcaption className="hero-image-caption">
            <p className="caption-text">{pageData.hero?.imageCaption}</p>
            <span className="caption-attribution">
              উৎস / চিত্রসৌজন্য: <strong>{pageData.hero?.imageAttribution}</strong>
            </span>
          </figcaption>
        </figure>
      </header>

      {/* মূল কন্টেন্ট ও সূচিপত্র (TOC) লেআউট */}
      <div className="page-body-container">
        {/* সাইডবার: বিষয়সূচি (Sticky Table of Contents) */}
        <aside className="page-sidebar">
          <div className="toc-sticky-box">
            <h3 className="toc-title">বিষয়সূচি (Contents)</h3>
            <nav className="toc-nav">
              {tocItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={"toc-link" + (activeToc === item.id ? " is-active" : "")}
                  onClick={() => setActiveToc(item.id)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="toc-footer">
              <Link to="/" className="toc-back-home">
                ← সম্পূর্ণ সময়রেখায় ফিরুন
              </Link>
            </div>
          </div>
        </aside>

        {/* মূল পাঠ্য অংশ (Main Article Stream) */}
        <main className="page-main-stream">
          {/* ১. সাধারণ পরিচিতি */}
          <section id="overview" className="content-section">
            <h2 className="section-title">{getHeading(pageData.overview, "১. সাধারণ পরিচিতি ও সারসংক্ষেপ (Overview)")}</h2>
            <div className="prose">
              {renderProse(pageData.overview)}
            </div>
          </section>

          {/* ২. দ্রুত তথ্য (Quick Facts) */}
          <section id="quick-facts" className="content-section">
            <h2 className="section-title">২. সংক্ষিপ্ত ও দ্রুত তথ্য (Quick Facts)</h2>
            <div className="quick-facts-grid">
              {(pageData.quickFacts || []).map((fact, i) => (
                <div key={i} className="qf-card">
                  <span className="qf-label">{fact.label}</span>
                  <span className="qf-value">{fact.value}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ৩. ঐতিহাসিক পটভূমি */}
          <section id="historical-background" className="content-section">
            <h2 className="section-title">{getHeading(pageData.historicalBackground, "৩. ঐতিহাসিক ও আঞ্চলিক পটভূমি (Historical Background)")}</h2>
            <div className="prose">
              {renderProse(pageData.historicalBackground)}
            </div>
          </section>

          {/* ৪. উৎপত্তি ও বিকাশ */}
          <section id="origin" className="content-section">
            <h2 className="section-title">{getHeading(pageData.originAndEstablishment || pageData.origin, "৪. উৎপত্তি ও প্রযুক্তিগত বিকাশ (Origin & Technological Evolution)")}</h2>
            <div className="prose">
              {renderProse(pageData.originAndEstablishment || pageData.origin)}
            </div>
          </section>

          {/* ৫. কালানুক্রমিক সময়রেখা */}
          <section id="timeline" className="content-section">
            <h2 className="section-title">৫. কালানুক্রমিক সময়রেখা (Chronological Timeline)</h2>
            <p className="section-intro">
              নিচে এই ঐতিহাসিক যুগের গুরুত্বপূর্ণ মাইলফলক এবং আবিষ্কারসমূহের সুনির্দিষ্ট কালানুক্রম লিপিবদ্ধ করা হলো:
            </p>
            <div className="chronology-list">
              {(pageData.timeline || []).map((t, idx) => (
                <div key={idx} className="chronology-node">
                  <div className="chronology-date-badge">
                    <span className="chrono-icon">⏳</span>
                    <strong>{t.date || t.year}</strong>
                  </div>
                  <div className="chronology-content-card">
                    <h3 className="chronology-event-title">{t.event || t.title}</h3>
                    <p className="chronology-event-desc">{t.explanation || t.description || t.significance}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ৬. গুরুত্বপূর্ণ ব্যক্তিবর্গ ও গবেষকবৃন্দ */}
          <section id="key-figures" className="content-section">
            <h2 className="section-title">৬. মূল ব্যক্তিত্ব ও গবেষকবৃন্দ (Key Figures)</h2>
            <p className="section-intro">
              এই ঐতিহাসিক সময়কাল ও সভ্যতার বিকাশে যেসব ব্যক্তিত্ব, ঐতিহাসিক ও গবেষক ভূমিকা রেখেছেন:
            </p>
            <div className="figures-grid">
              {(pageData.keyFigures || []).map((fig, idx) => (
                <div key={idx} className="figure-card">
                  <div className="figure-header">
                    <h3 className="figure-name">
                      {fig.name || fig.nameBn} {fig.nameEn ? <small style={{ opacity: 0.8, fontSize: "0.85em" }}>({fig.nameEn})</small> : null}
                    </h3>
                    <span className="figure-role">{fig.role}</span>
                  </div>
                  {fig.period && <div className="figure-period">সময়কাল: {fig.period}</div>}
                  {(fig.contribution || fig.bio) && (
                    <p className="figure-contribution">
                      <strong>অবদান / পরিচিতি:</strong> {fig.contribution || fig.bio}
                    </p>
                  )}
                  {fig.significance && (
                    <p className="figure-significance">
                      <strong>ঐতিহাসিক গুরুত্ব:</strong> {fig.significance}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* ৭. রাজনৈতিক ও সামাজিক সংগঠন */}
          <section id="political-social" className="content-section">
            <h2 className="section-title">{getHeading(pageData.politicalAndSocial || pageData.politicalSocial, "৭. রাজনৈতিক ও সামাজিক কাঠামো (Political & Social Organization)")}</h2>
            <div className="prose">
              {renderProse(pageData.politicalAndSocial || pageData.politicalSocial)}
            </div>
          </section>

          {/* ৮. ভূগোল ও ভূপ্রকৃতি */}
          <section id="geography" className="content-section">
            <h2 className="section-title">{getHeading(pageData.geographyAndTerritory || pageData.geography, "৮. ভূগোল ও ভূপ্রকৃতি (Geography & Landscape)")}</h2>
            <div className="prose">
              {renderProse(pageData.geographyAndTerritory || pageData.geography)}
            </div>
          </section>

          {/* ৯. সমাজ ও সংস্কৃতি */}
          <section id="society-culture" className="content-section">
            <h2 className="section-title">{getHeading(pageData.societyAndCulture || pageData.societyCulture, "৯. সমাজ ও সংস্কৃতি (Society & Culture)")}</h2>
            <div className="prose">
              {renderProse(pageData.societyAndCulture || pageData.societyCulture)}
            </div>
          </section>

          {/* ১০. অর্থনীতি ও উৎপাদন */}
          <section id="economy" className="content-section">
            <h2 className="section-title">{getHeading(pageData.economy || pageData.economicSystem, "১০. অর্থনীতি ও উৎপাদন (Economy & Production)")}</h2>
            <div className="prose">
              {renderProse(pageData.economy || pageData.economicSystem)}
            </div>
          </section>

          {/* ১১. ধর্মবিশ্বাস ও দর্শন */}
          <section id="religion" className="content-section">
            <h2 className="section-title">{getHeading(pageData.religionAndPhilosophy || pageData.religion, "১১. ধর্মবিশ্বাস ও দর্শন (Religion & Philosophy)")}</h2>
            <div className="prose">
              {renderProse(pageData.religionAndPhilosophy || pageData.religion)}
            </div>
          </section>

          {/* ১২. প্রতিরক্ষা ও সামরিক রূপরেখা */}
          <section id="military" className="content-section">
            <h2 className="section-title">{getHeading(pageData.militaryAndDefense || pageData.military, "১২. প্রতিরক্ষা ও সামরিক রূপরেখা (Military & Defense)")}</h2>
            <div className="prose">
              {renderProse(pageData.militaryAndDefense || pageData.military)}
            </div>
          </section>

          {/* ১৩. প্রধান মাইলফলকসমূহ */}
          <section id="major-events" className="content-section">
            <h2 className="section-title">১৩. প্রধান ঐতিহাসিক মাইলফলক (Major Milestones)</h2>
            <div className="milestones-grid">
              {(pageData.majorEvents || []).map((evt, idx) => (
                <div key={idx} className="milestone-card">
                  <div className="milestone-top">
                    <span className="milestone-date">{evt.date || evt.year}</span>
                    <h3 className="milestone-name">{evt.name || evt.title}</h3>
                  </div>
                  <div className="milestone-body">
                    {(evt.whatHappened || evt.description) && (
                      <p>
                        <strong>ঘটনাবলী:</strong> {evt.whatHappened || evt.description}
                      </p>
                    )}
                    {evt.whyItMattered && (
                      <p>
                        <strong>তাৎপর্য:</strong> {evt.whyItMattered}
                      </p>
                    )}
                    {evt.result && (
                      <p>
                        <strong>ফলাফল:</strong> {evt.result}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ১৪. রূপান্তর ও পরিসমাপ্তি */}
          <section id="decline" className="content-section">
            <h2 className="section-title">{getHeading(pageData.declineAndTransition || pageData.decline, "১৪. রূপান্তর ও পরিসমাপ্তি (Decline & Transition)")}</h2>
            <div className="prose">
              {renderProse(pageData.declineAndTransition || pageData.decline)}
            </div>
          </section>

          {/* ১৫. ঐতিহাসিক তাৎপর্য ও উত্তরাধিকার */}
          <section id="legacy" className="content-section">
            <h2 className="section-title">{getHeading(pageData.legacyAndSignificance || pageData.legacy, "১৫. ঐতিহাসিক তাৎপর্য ও উত্তরাধিকার (Historical Legacy)")}</h2>
            <div className="prose">
              {renderProse(pageData.legacyAndSignificance || pageData.legacy)}
            </div>
          </section>

          {/* ১৬. প্রত্নতাত্ত্বিক প্রমাণাদি ও প্রধান সাইটসমূহ */}
          <section id="archaeological-evidence" className="content-section">
            <h2 className="section-title">{pageData.archaeologicalEvidence?.heading || "১৬. প্রত্নতাত্ত্বিক প্রমাণ ও সাইটসমূহ (Archaeological Evidence)"}</h2>
            <p className="section-intro">{pageData.archaeologicalEvidence?.description || pageData.archaeologicalEvidence?.summary}</p>
            {/* ইন্টারেক্টিভ সাইট এক্সপ্লোরার */}
            <ArchaeologicalSitesExplorer sites={pageData.archaeologicalEvidence?.sites || []} />
          </section>

          {/* ১৭. ইতিহাসবিদদের বিতর্ক ও ভিন্নমত */}
          <section id="scholarly-debates" className="content-section">
            <h2 className="section-title">১৭. পণ্ডিতদের বিতর্ক ও ভিন্নমত (Scholarly Debates & Disagreements)</h2>
            <div className="debates-container">
              {(pageData.scholarlyDebates || []).map((deb, idx) => (
                <div key={idx} className="debate-box">
                  <h3 className="debate-title">{deb.topic}</h3>
                  {deb.content && <p className="debate-content">{deb.content}</p>}
                  {deb.summary && <p className="debate-content">{deb.summary}</p>}
                  {deb.interpretations && Array.isArray(deb.interpretations) && (
                    <div className="debate-interpretations" style={{ marginTop: "1rem" }}>
                      {deb.interpretations.map((interp, j) => (
                        <div key={j} className="debate-interp-item" style={{ background: "rgba(255,255,255,0.03)", borderLeft: "3px solid var(--accent-gold, #d4af37)", padding: "0.75rem 1rem", marginBottom: "0.5rem", borderRadius: "0 6px 6px 0" }}>
                          <strong style={{ color: "var(--accent-gold, #d4af37)" }}>{interp.historian}:</strong>
                          <p style={{ margin: "0.25rem 0 0 0" }}>{interp.view}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* ১৮. প্রাথমিক ও মাধ্যমিক উৎসসমূহ */}
          <section id="sources-section" className="content-section">
            <h2 className="section-title">১৮. উৎস ও তথ্যসূত্র (Sources & References)</h2>
            <div className="sources-split">
              <div className="sources-block">
                <h3 className="sources-subheading">📜 প্রাথমিক উৎস (Primary Sources)</h3>
                <ul className="sources-list">
                  {(pageData.sources?.primary || []).map((s, idx) => (
                    <li key={idx} className="source-item">
                      <span className="source-title">"{s.title}"</span> {s.year ? `(${s.year})` : s.date ? `(${s.date})` : ""}
                      <div className="source-author">
                        {s.author ? `প্রণেতা/লেখক: ${s.author}` : ""} {s.publisher ? `| প্রকাশক: ${s.publisher}` : s.type ? `| ধরন: ${s.type}` : ""}
                      </div>
                      <p className="source-note">{s.description || s.notes}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sources-block">
                <h3 className="sources-subheading">📚 মাধ্যমিক উৎস (Secondary Sources)</h3>
                <ul className="sources-list">
                  {(pageData.sources?.secondary || []).map((s, idx) => (
                    <li key={idx} className="source-item">
                      <span className="source-title">"{s.title}"</span> {s.year ? `(${s.year})` : s.date ? `(${s.date})` : ""}
                      <div className="source-author">
                        {s.author ? `লেখক: ${s.author}` : ""} {s.publisher ? `| প্রকাশক: ${s.publisher}` : ""}
                      </div>
                      <p className="source-note">{s.description || s.notes}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* ১৯. আরও গভীর পাঠ */}
          <section id="further-reading" className="content-section">
            <h2 className="section-title">১৯. আরও গভীর পাঠ ও গ্রন্থপঞ্জি (Further Reading)</h2>
            <div className="further-reading-grid">
              {(pageData.furtherReading || []).map((item, idx) => (
                <div key={idx} className="reading-card">
                  <h3 className="reading-title">{item.title}</h3>
                  <p className="reading-author">{item.author} {item.publisher ? `• ${item.publisher}` : ""} {item.year ? `(${item.year})` : ""}</p>
                  <p className="reading-note">{item.description || item.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ২০. সম্পর্কিত বিষয়সমূহ */}
          <section id="related-topics" className="content-section">
            <h2 className="section-title">২০. সম্পর্কিত বিষয় ও কালপরিক্রমা (Related Topics)</h2>
            <div className="related-topics-nav">
              {(pageData.relatedTopics || []).map((rel, idx) => (
                <div key={idx} className="related-card">
                  <span className="rel-badge">{rel.relation || rel.period}</span>
                  <h3 className="rel-name">
                    {rel.slug ? (
                      <Link to={`/history/${rel.slug}`} style={{ color: "inherit", textDecoration: "none" }}>
                        {rel.name || rel.title} ↗
                      </Link>
                    ) : (
                      rel.name || rel.title
                    )}
                  </h3>
                </div>
              ))}
            </div>
          </section>

          {/* ২১. পেজ মেটাডেটা ও এসইও প্রিভিউ */}
          <section id="metadata-preview" className="content-section">
            <h2 className="section-title">২১. পৃষ্ঠা মেটাডেটা ও এসইও স্পেসিফিকেশন (Page Metadata)</h2>
            <div className="metadata-card">
              <div className="meta-row">
                <span className="meta-key">SEO Title:</span>
                <span className="meta-value">{pageData.metadata?.seoTitle}</span>
              </div>
              <div className="meta-row">
                <span className="meta-key">Meta Description:</span>
                <span className="meta-value">{pageData.metadata?.metaDescription}</span>
              </div>
              <div className="meta-row">
                <span className="meta-key">URL Slug:</span>
                <code className="meta-slug">/history/{pageData.metadata?.urlSlug || pageData.metadata?.slug || pageData.slug}</code>
              </div>
              {pageData.metadata?.ogTitle && (
                <div className="meta-row">
                  <span className="meta-key">Open Graph Title:</span>
                  <span className="meta-value">{pageData.metadata.ogTitle}</span>
                </div>
              )}
              {pageData.metadata?.keywords && Array.isArray(pageData.metadata.keywords) && (
                <div className="meta-row">
                  <span className="meta-key">কীওয়ার্ডসমূহ:</span>
                  <div className="meta-tags">
                    {pageData.metadata.keywords.map((kw, i) => (
                      <span key={i} className="meta-tag">{kw}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* ২২. গবেষণার সত্যতা ও উৎস সারণী (Source Transparency) */}
          <section id="source-transparency" className="content-section">
            <h2 className="section-title">২২. গবেষণার সত্যতা ও উৎস সারণী (Research Source Transparency)</h2>
            <p className="section-intro">
              এই পাতার প্রতিটি ঐতিহাসিক দাবি, কালপঞ্জি ও প্রত্নতাত্ত্বিক তথ্যের জন্য যাচাইকৃত প্রামাণ্য ডিজিটাল ও একাডেমিক উৎসের পূর্ণ তালিকা:
            </p>
            <div className="table-responsive">
              <table className="transparency-table">
                <thead>
                  <tr>
                    <th>উৎস / সংস্থা</th>
                    <th>লেখক / প্রতিষ্ঠান</th>
                    <th>প্রকাশনা শিরোনাম</th>
                    <th>উৎস লিংক (Verified URL)</th>
                    <th>প্রকাশ / সংযোগ কাল</th>
                    <th>ধরন ও নির্ভরযোগ্যতা</th>
                  </tr>
                </thead>
                <tbody>
                  {(pageData.sourceTransparency || []).map((src, idx) => (
                    <tr key={idx}>
                      <td className="src-name"><strong>{src.name}</strong></td>
                      <td>{src.author}</td>
                      <td>{src.publication}</td>
                      <td>
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="src-link"
                        >
                          উৎস দেখুন ↗
                        </a>
                      </td>
                      <td>{src.date} <br /><small>সংগৃহীত: {src.accessDate}</small></td>
                      <td>
                        <span className="src-type-pill">{src.type}</span>
                        <div className="src-notes">{src.notes}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>

      {/* ফুটার নেভিগেশন */}
      <footer className="page-article-footer">
        <div className="footer-nav-between">
          {pageData.navigation?.prev ? (
            <Link to={`/history/${pageData.navigation.prev.slug}`} className="btn-secondary">
              &larr; পূর্ববর্তী: {pageData.navigation.prev.name}
            </Link>
          ) : (
            <Link to="/" className="btn-secondary">
              &larr; সম্পূর্ণ সময়রেখায় ফিরে যান
            </Link>
          )}

          <Link to="/" className="btn-secondary home-center-btn">
            🏛️ সময়রেখা সূচি
          </Link>

          {pageData.navigation?.next && (
            <Link to={`/history/${pageData.navigation.next.slug}`} className="btn-secondary btn-next-highlight">
              পরবর্তী: {pageData.navigation.next.name} &rarr;
            </Link>
          )}
        </div>
      </footer>
    </article>
  );
}
