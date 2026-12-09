// Marquesina con fichas de imagen entre las frases.
export default function DropMarquee({ items, images }) {
  const group = prefix => items.map((text, index) => <span key={`${prefix}${index}`} className="dmItem"><em>{text}</em><i className="dmChip" style={{ backgroundImage: `url(${images[index % images.length]})` }}/></span>);
  return <div className="dropMarquee" aria-label={items.join(", ")}><div className="dmTrack" aria-hidden="true">{group("a")}{group("b")}</div></div>;
}
