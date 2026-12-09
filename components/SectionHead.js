export default function SectionHead({ title, note, id }) {
  return (
    <div className="section-head">
      <span className="slits" aria-hidden="true"><i /><i /><i /></span>
      <h2 className="section-title" id={id}>{title}</h2>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}
