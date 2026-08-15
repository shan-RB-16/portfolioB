export default function SectionHeading({ num, title }) {
  return (
    <div className="section-heading">
      <span className="num">{num}.</span>
      <h2>{title}</h2>
      <span className="rule" />
    </div>
  );
}
