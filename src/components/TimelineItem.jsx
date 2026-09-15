import { useState } from "react";
import { Link } from "react-router-dom";

function highlight(text, query) {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark>{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  );
}

export default function TimelineItem({ item, query, forceOpen }) {
  const [open, setOpen] = useState(false);
  const hasChildren = Array.isArray(item.children) && item.children.length > 0;
  const isOpen = forceOpen || open;
  const hasDedicatedPage = Boolean(item.slug && item.hasPage);

  return (
    <li className={`tl-item ${hasDedicatedPage ? "has-page-highlight" : ""}`}>
      <span className="tl-dot" aria-hidden="true" />
      <div className="tl-card">
        <div className="tl-card-header-wrapper">
          <button
            type="button"
            className={"tl-card-head" + (hasChildren ? " is-clickable" : "")}
            onClick={() => hasChildren && setOpen((o) => !o)}
            aria-expanded={hasChildren ? isOpen : undefined}
            disabled={!hasChildren}
          >
            <div className="tl-name-group">
              <span className="tl-name">{highlight(item.name, query)}</span>
              {item.englishName && <span className="tl-name-en">({item.englishName})</span>}
              {hasDedicatedPage && <span className="tl-page-badge">সম্পূর্ণ পৃষ্ঠা প্রস্তুত</span>}
            </div>

            {item.date && <span className="tl-date">{item.date}</span>}
            {hasChildren && (
              <span className={"tl-caret" + (isOpen ? " is-open" : "")} aria-hidden="true">
                ▾
              </span>
            )}
          </button>
        </div>

        {item.summary && (
          <p className="tl-item-summary">{item.summary}</p>
        )}

        {hasDedicatedPage && (
          <div className="tl-page-action-row">
            <Link to={`/history/${item.slug}`} className="tl-page-link-btn">
              📖 সম্পূর্ণ ইতিহাস পড়ুন ({item.name}) &rarr;
            </Link>
          </div>
        )}

        {hasChildren && isOpen && (
          <ul className="tl-children">
            {item.children.map((child) => (
              <li key={child.name} className="tl-child">
                <span className="tl-child-name">{highlight(child.name, query)}</span>
                {child.date && <span className="tl-child-date">{child.date}</span>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
