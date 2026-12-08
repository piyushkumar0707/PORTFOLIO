export default function SectionHead({ n, kicker, title, aside }) {
  return (
    <div className="shead" data-reveal>
      <p className="mono shead__kicker">
        <span>{n}</span> {kicker}
      </p>
      <div className="shead__row">
        <h2 className="shead__title">{title}</h2>
        {aside && <div className="shead__aside">{aside}</div>}
      </div>
    </div>
  );
}
