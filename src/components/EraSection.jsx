import TimelineItem from "./TimelineItem";

export default function EraSection({ era, index, query, forceOpen }) {
  return (
    <section className="era" id={era.id} style={{ "--era-index": index }}>
      <header className="era-header">
        <h2 className="era-title">{era.title}</h2>
        <span className="era-subtitle">{era.subtitle}</span>
      </header>
      <ul className="tl-list">
        {era.items.map((item) => (
          <TimelineItem key={item.name} item={item} query={query} forceOpen={forceOpen} />
        ))}
      </ul>
    </section>
  );
}
