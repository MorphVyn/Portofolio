export default function SectionHead({ label, title, decode = false }) {
  return (
    <div className="section-head">
      <span className="label">{label}</span>
      <div className={decode ? 'section-title decode-target' : 'section-title'}>{title}</div>
    </div>
  );
}
