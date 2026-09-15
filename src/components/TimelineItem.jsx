import { useState } from "react";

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

  return (
    <li className="tl-item">
      <span className="tl-dot" aria-hidden="true" />
      <div className="tl-card">
        <button
          type="button"
          className={"tl-card-head" + (hasChildren ? " is-clickable" : "")}
          onClick={() => hasChildren && setOpen((o) => !o)}
          aria-expanded={hasChildren ? isOpen : undefined}
          disabled={!hasChildren}
        >
          <span className="tl-name">{highlight(item.name, query)}</span>
          {item.date && <span className="tl-date">{item.date}</span>}
          {hasChildren && (
            <span className={"tl-caret" + (isOpen ? " is-open" : "")} aria-hidden="true">
              ▾
            </span>
          )}
        </button>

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
