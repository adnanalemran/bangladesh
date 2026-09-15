// src/components/HistoricalPage.jsx
// পৃথক ঐতিহাসিক বিষয়ের স্বয়ংসম্পূর্ণ এনসাইক্লোপিডিক পেজ টেমপ্লেট

import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getPageBySlug } from "../data/pages";
import ArchaeologicalSitesExplorer from "./ArchaeologicalSitesExplorer";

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
            <span className="hero-period-pill">{pageData.dates.timelineDisplay}</span>
          </div>

          <h1 className="page-title-bn">{pageData.titleBn}</h1>
          <h2 className="page-title-en">{pageData.titleEn}</h2>

          <blockquote className="hero-lead-quote">
            "{pageData.subtitle}"
          </blockquote>

          <div className="hero-meta-summary">
            <div className="hero-meta-col">
              <span className="meta-col-title">📍 ভৌগোলিক অঞ্চল:</span>
              <p className="meta-col-val">{pageData.hero.geography}</p>
            </div>
            <div className="hero-meta-col">
              <span className="meta-col-title">🔗 সংশ্লিষ্ট সভ্যতা ও বিস্তার:</span>
              <p className="meta-col-val">{pageData.hero.relatedCivilization}</p>
            </div>
          </div>
        </div>

        {/* হিরো ইমেজ ও ক্যাপশন */}
        <figure className="hero-media-card">
          <img
            src={pageData.hero.image}
            alt={pageData.metadata.imageAltText}
            className="hero-main-image"
            loading="eager"
          />
          <figcaption className="hero-image-caption">
            <p className="caption-text">{pageData.hero.imageCaption}</p>
            <span className="caption-attribution">
              উৎস / চিত্রসৌজন্য: <strong>{pageData.hero.imageAttribution}</strong>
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
            <h2 className="section-title">{pageData.overview.heading}</h2>
            <div className="prose">
              {pageData.overview.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* ২. দ্রুত তথ্য (Quick Facts) */}
          <section id="quick-facts" className="content-section">
            <h2 className="section-title">সংক্ষিপ্ত ও দ্রুত তথ্য (Quick Facts)</h2>
            <div className="quick-facts-grid">
              {pageData.quickFacts.map((fact, i) => (
                <div key={i} className="qf-card">
                  <span className="qf-label">{fact.label}</span>
                  <span className="qf-value">{fact.value}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ৩. ঐতিহাসিক পটভূমি */}
          <section id="historical-background" className="content-section">
            <h2 className="section-title">{pageData.historicalBackground.heading}</h2>
            <div className="prose">
              {pageData.historicalBackground.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* ৪. উৎপত্তি ও বিকাশ */}
          <section id="origin" className="content-section">
            <h2 className="section-title">{pageData.originAndEstablishment.heading}</h2>
            <div className="prose">
              {pageData.originAndEstablishment.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* ৫. কালানুক্রমিক সময়রেখা */}
          <section id="timeline" className="content-section">
            <h2 className="section-title">কালানুক্রমিক সময়রেখা (Chronological Timeline)</h2>
            <p className="section-intro">
              নিচে নব্যপ্রস্তর যুগের গুরুত্বপূর্ণ মাইলফলক এবং আধুনিক আবিষ্কারসমূহের সুনির্দিষ্ট কালানুক্রম লিপিবদ্ধ করা হলো:
            </p>
            <div className="chronology-list">
              {pageData.timeline.map((t, idx) => (
                <div key={idx} className="chronology-node">
                  <div className="chronology-date-badge">
                    <span className="chrono-icon">⏳</span>
                    <strong>{t.date}</strong>
                  </div>
                  <div className="chronology-content-card">
                    <h3 className="chronology-event-title">{t.event}</h3>
                    <p className="chronology-event-desc">{t.explanation}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ৬. গুরুত্বপূর্ণ ব্যক্তিবর্গ ও গবেষকবৃন্দ */}
          <section id="key-figures" className="content-section">
            <h2 className="section-title">মূল গবেষক ও ঐতিহাসিক ব্যক্তিত্ব (Key Figures)</h2>
            <p className="section-intro">
              বাংলাদেশের প্রাগৈতিহাসিক ঐতিহ্য ও নব্যপ্রস্তর স্তরের আবিষ্কারে যেসব ঐতিহাসিক ও গবেষক পথিকৃৎ ভূমিকা রেখেছেন:
            </p>
            <div className="figures-grid">
              {pageData.keyFigures.map((fig, idx) => (
                <div key={idx} className="figure-card">
                  <div className="figure-header">
                    <h3 className="figure-name">{fig.name}</h3>
                    <span className="figure-role">{fig.role}</span>
                  </div>
                  <div className="figure-period">সময়কাল: {fig.period}</div>
                  <p className="figure-contribution">
                    <strong>অবদান:</strong> {fig.contribution}
                  </p>
                  <p className="figure-significance">
                    <strong>ঐতিহাসিক গুরুত্ব:</strong> {fig.significance}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ৭. রাজনৈতিক ও সামাজিক সংগঠন */}
          <section id="political-social" className="content-section">
            <h2 className="section-title">{pageData.politicalAndSocial.heading}</h2>
            <div className="prose">
              {pageData.politicalAndSocial.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* ৮. ভূগোল ও ভূপ্রকৃতি */}
          <section id="geography" className="content-section">
            <h2 className="section-title">{pageData.geographyAndTerritory.heading}</h2>
            <div className="prose">
              {pageData.geographyAndTerritory.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* ৯. সমাজ ও সংস্কৃতি */}
          <section id="society-culture" className="content-section">
            <h2 className="section-title">{pageData.societyAndCulture.heading}</h2>
            <div className="prose">
              {pageData.societyAndCulture.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* ১০. অর্থনীতি ও উৎপাদন */}
          <section id="economy" className="content-section">
            <h2 className="section-title">{pageData.economy.heading}</h2>
            <div className="prose">
              {pageData.economy.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* ১১. ধর্মবিশ্বাস ও দর্শন */}
          <section id="religion" className="content-section">
            <h2 className="section-title">{pageData.religionAndPhilosophy.heading}</h2>
            <div className="prose">
              {pageData.religionAndPhilosophy.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* ১২. প্রতিরক্ষা ও সামরিক রূপরেখা */}
          <section id="military" className="content-section">
            <h2 className="section-title">{pageData.militaryAndDefense.heading}</h2>
            <div className="prose">
              {pageData.militaryAndDefense.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* ১৩. প্রধান মাইলফলকসমূহ */}
          <section id="major-events" className="content-section">
            <h2 className="section-title">প্রধান ঐতিহাসিক মাইলফলক (Major Milestones)</h2>
            <div className="milestones-grid">
              {pageData.majorEvents.map((evt, idx) => (
                <div key={idx} className="milestone-card">
                  <div className="milestone-top">
                    <span className="milestone-date">{evt.date}</span>
                    <h3 className="milestone-name">{evt.name}</h3>
                  </div>
                  <div className="milestone-body">
                    <p>
                      <strong>কী ঘটেছিল:</strong> {evt.whatHappened}
                    </p>
                    <p>
                      <strong>তাৎপর্য:</strong> {evt.whyItMattered}
                    </p>
                    <p>
                      <strong>ফলাফল:</strong> {evt.result}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ১৪. রূপান্তর ও পরিসমাপ্তি */}
          <section id="decline" className="content-section">
            <h2 className="section-title">{pageData.declineAndTransition.heading}</h2>
            <div className="prose">
              {pageData.declineAndTransition.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* ১৫. ঐতিহাসিক তাৎপর্য ও উত্তরাধিকার */}
          <section id="legacy" className="content-section">
            <h2 className="section-title">{pageData.legacyAndSignificance.heading}</h2>
            <div className="prose">
              {pageData.legacyAndSignificance.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* ১৬. প্রত্নতাত্ত্বিক প্রমাণাদি ও প্রধান সাইটসমূহ */}
          <section id="archaeological-evidence" className="content-section">
            <h2 className="section-title">{pageData.archaeologicalEvidence.heading}</h2>
            <p className="section-intro">{pageData.archaeologicalEvidence.description}</p>
            {/* ইন্টারেক্টিভ সাইট এক্সপ্লোরার */}
            <ArchaeologicalSitesExplorer sites={pageData.archaeologicalEvidence.sites} />
          </section>

          {/* ১৭. ইতিহাসবিদদের বিতর্ক ও ভিন্নমত */}
          <section id="scholarly-debates" className="content-section">
            <h2 className="section-title">পণ্ডিতদের বিতর্ক ও ভিন্নমত (Scholarly Debates & Disagreements)</h2>
            <div className="debates-container">
              {pageData.scholarlyDebates.map((deb, idx) => (
                <div key={idx} className="debate-box">
                  <h3 className="debate-title">{deb.topic}</h3>
                  <p className="debate-content">{deb.content}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ১৮. প্রাথমিক ও মাধ্যমিক উৎসসমূহ */}
          <section id="sources-section" className="content-section">
            <h2 className="section-title">উৎস ও তথ্যসূত্র (Sources & References)</h2>
            <div className="sources-split">
              <div className="sources-block">
                <h3 className="sources-subheading">📜 প্রাথমিক উৎস (Primary Sources)</h3>
                <ul className="sources-list">
                  {pageData.sources.primary.map((s, idx) => (
                    <li key={idx} className="source-item">
                      <span className="source-title">"{s.title}"</span> ({s.year})
                      <div className="source-author">প্রণেতা: {s.author} | প্রকাশক: {s.publisher}</div>
                      <p className="source-note">{s.description}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sources-block">
                <h3 className="sources-subheading">📚 মাধ্যমিক উৎস (Secondary Sources)</h3>
                <ul className="sources-list">
                  {pageData.sources.secondary.map((s, idx) => (
                    <li key={idx} className="source-item">
                      <span className="source-title">"{s.title}"</span> ({s.year})
                      <div className="source-author">লেখক: {s.author} | প্রকাশক: {s.publisher}</div>
                      <p className="source-note">{s.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* ১৯. আরও গভীর পাঠ */}
          <section id="further-reading" className="content-section">
            <h2 className="section-title">আরও গভীর পাঠ ও গ্রন্থপঞ্জি (Further Reading)</h2>
            <div className="further-reading-grid">
              {pageData.furtherReading.map((item, idx) => (
                <div key={idx} className="reading-card">
                  <h3 className="reading-title">{item.title}</h3>
                  <p className="reading-author">{item.author} &bull; {item.publisher}</p>
                  <p className="reading-note">{item.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ২০. সম্পর্কিত বিষয়সমূহ */}
          <section id="related-topics" className="content-section">
            <h2 className="section-title">সম্পর্কিত বিষয় ও কালপরিক্রমা (Related Topics)</h2>
            <div className="related-topics-nav">
              {pageData.relatedTopics.map((rel, idx) => (
                <div key={idx} className="related-card">
                  <span className="rel-badge">{rel.relation}</span>
                  <h3 className="rel-name">{rel.name}</h3>
                </div>
              ))}
            </div>
          </section>

          {/* ২১. পেজ মেটাডেটা ও এসইও প্রিভিউ */}
          <section id="metadata-preview" className="content-section">
            <h2 className="section-title">পৃষ্ঠা মেটাডেটা ও এসইও স্পেসিফিকেশন (Page Metadata)</h2>
            <div className="metadata-card">
              <div className="meta-row">
                <span className="meta-key">SEO Title:</span>
                <span className="meta-value">{pageData.metadata.seoTitle}</span>
              </div>
              <div className="meta-row">
                <span className="meta-key">Meta Description:</span>
                <span className="meta-value">{pageData.metadata.metaDescription}</span>
              </div>
              <div className="meta-row">
                <span className="meta-key">URL Slug:</span>
                <code className="meta-slug">{pageData.metadata.urlSlug}</code>
              </div>
              <div className="meta-row">
                <span className="meta-key">Open Graph Title:</span>
                <span className="meta-value">{pageData.metadata.ogTitle}</span>
              </div>
              <div className="meta-row">
                <span className="meta-key">Open Graph Description:</span>
                <span className="meta-value">{pageData.metadata.ogDescription}</span>
              </div>
              <div className="meta-row">
                <span className="meta-key">Image Alt Text:</span>
                <span className="meta-value">{pageData.metadata.imageAltText}</span>
              </div>
              <div className="meta-row">
                <span className="meta-key">কীওয়ার্ডসমূহ:</span>
                <div className="meta-tags">
                  {pageData.metadata.keywords.map((kw, i) => (
                    <span key={i} className="meta-tag">{kw}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ২২. গবেষণার সত্যতা ও উৎস সারণী (Source Transparency) */}
          <section id="source-transparency" className="content-section">
            <h2 className="section-title">গবেষণার সত্যতা ও উৎস সারণী (Research Source Transparency)</h2>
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
                  {pageData.sourceTransparency.map((src, idx) => (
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
