// Komposisi pelat armor abstrak — elemen visual utama hero.
// --i = urutan animasi, --dx/--dy = arah datang pelat.
const PLATES = [
  { cls: 'p-dark',    pts: '200,96 312,150 292,262 200,312 108,262 88,150', dx: '0px', dy: '18px' },
  { cls: 'p-cobalt',  pts: '88,150 150,182 150,268 108,262', dx: '-26px', dy: '0px' },
  { cls: 'p-cobalt',  pts: '312,150 250,182 250,268 292,262', dx: '26px', dy: '0px' },
  { cls: 'p-white',   pts: '200,150 250,182 250,286 200,340 200,214', dx: '18px', dy: '18px' },
  { cls: 'p-shade',   pts: '200,150 150,182 150,286 200,340 200,214', dx: '-18px', dy: '18px' },
  { cls: 'p-white',   pts: '60,92 150,140 132,160 46,120', dx: '-30px', dy: '-20px' },
  { cls: 'p-white',   pts: '340,92 250,140 268,160 354,120', dx: '30px', dy: '-20px' },
  { cls: 'p-crimson', pts: '200,340 220,356 200,376 180,356', dx: '0px', dy: '24px' },
];

export default function Crest() {
  return (
    <div className="crest" aria-hidden="true">
      <svg viewBox="0 0 400 400">
        <circle className="ring" cx="200" cy="200" r="186" />
        <polyline className="v-line" points="96,52 200,170 304,52" />
        {PLATES.map((p, i) => (
          <polygon
            key={i}
            className={`plate ${p.cls}`}
            points={p.pts}
            style={{ '--i': i, '--dx': p.dx, '--dy': p.dy }}
          />
        ))}
        <path className="panel-line" d="M200 214v126M150 230h-38M250 230h38" />
      </svg>
    </div>
  );
}
