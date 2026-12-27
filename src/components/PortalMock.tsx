// Illustration only — shows the planned worker-verification experience.
// The QR pattern is decorative (not scannable) and every value is sample data.

function qrCells(size = 25) {
  let s = 20260815;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const finder = (x: number, y: number) =>
    (x < 8 && y < 8) || (x >= size - 8 && y < 8) || (x < 8 && y >= size - 8);
  const cells: [number, number][] = [];
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) if (!finder(x, y) && rnd() > 0.52) cells.push([x, y]);
  return { size, cells };
}

function Finder({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="7" height="7" fill="#003478" />
      <rect x="1" y="1" width="5" height="5" fill="#fff" />
      <rect x="2" y="2" width="3" height="3" fill="#003478" />
    </g>
  );
}

export function QrSticker({ className = "" }: { className?: string }) {
  const { size, cells } = qrCells();
  return (
    <svg viewBox={`-2 -2 ${size + 4} ${size + 4}`} className={className} role="img" aria-label="Illustration of a QR code hard hat sticker">
      <rect x="-2" y="-2" width={size + 4} height={size + 4} fill="#fff" />
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#003478" />
      ))}
      <Finder x={0} y={0} />
      <Finder x={size - 7} y={0} />
      <Finder x={0} y={size - 7} />
    </svg>
  );
}

const rows = [
  ["OSHA 10-Hour", "Valid through 08/2028"],
  ["Fall Protection", "Valid through 03/2027"],
  ["Site Orientation", "Completed 10/2026"],
];

export function PhoneMock({ className = "" }: { className?: string }) {
  return (
    <div className={`mx-auto w-[270px] border-[7px] border-ink bg-paper p-0 shadow-[0_30px_60px_-30px_rgba(11,26,46,0.45)] ${className}`} style={{ borderRadius: 32 }}>
      <div className="overflow-hidden" style={{ borderRadius: 24 }}>
        <div className="flex items-center justify-between bg-ink px-4 py-2.5">
          <span className="label !text-white/70 !text-[0.62rem]">Worker verification</span>
          <span className="label !text-[0.62rem] !text-white/50">Sample</span>
        </div>
        <div className="space-y-4 px-5 pb-5 pt-5">
          <div>
            <p className="font-display text-xl font-extrabold leading-tight">Sample Worker</p>
            <p className="text-[0.8rem] text-steel">Journeyman Welder &middot; Sample Contractor Co.</p>
          </div>
          <div className="flex items-center gap-3 bg-[#1f7a4d] px-4 py-3 text-white">
            <span className="flex h-6 w-6 items-center justify-center bg-white text-[#1f7a4d]" aria-hidden>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7" /></svg>
            </span>
            <span className="text-[0.95rem] font-semibold tracking-[0.08em]">CLEARED TO WORK</span>
          </div>
          <ul className="divide-y divide-line border-y border-line text-[0.82rem]">
            {rows.map(([a, b]) => (
              <li key={a} className="flex items-center justify-between gap-3 py-2.5">
                <span className="font-semibold">{a}</span>
                <span className="text-right text-steel">{b}</span>
              </li>
            ))}
            <li className="flex items-center justify-between gap-3 py-2.5">
              <span className="font-semibold">Drug screen</span>
              <span className="font-semibold text-[#1f7a4d]">Compliant</span>
            </li>
          </ul>
          <p className="label !text-[0.6rem]">Illustration &middot; sample data</p>
        </div>
      </div>
    </div>
  );
}
