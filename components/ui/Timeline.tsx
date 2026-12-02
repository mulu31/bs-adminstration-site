export interface TimelineEntry {
  id: string;
  eyebrow?: string;
  title: string;
  description: string;
}

export function Timeline({ items }: { items: TimelineEntry[] }) {
  return (
    <ol className="timeline" role="list">
      {items.map((item) => (
        <li key={item.id} className="timeline-item">
          <span className="timeline-item__marker" aria-hidden="true" />
          {item.eyebrow && (
            <p className="timeline-item__eyebrow">{item.eyebrow}</p>
          )}
          <h3 className="timeline-item__title">{item.title}</h3>
          <p className="timeline-item__body">{item.description}</p>
        </li>
      ))}
    </ol>
  );
}
