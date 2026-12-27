type P = { className?: string };
const base = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const ArrowRight = ({ className }: P) => (
  <svg {...base} className={className}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const ArrowDown = ({ className }: P) => (
  <svg {...base} className={className}><path d="M12 5v14M6 13l6 6 6-6" /></svg>
);
export const Chevron = ({ className }: P) => (
  <svg {...base} width={14} height={14} className={className}><path d="M6 9l6 6 6-6" /></svg>
);
export const Menu = ({ className }: P) => (
  <svg {...base} width={26} height={26} className={className}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
export const Close = ({ className }: P) => (
  <svg {...base} width={26} height={26} className={className}><path d="M6 6l12 12M18 6L6 18" /></svg>
);
export const Mail = ({ className }: P) => (
  <svg {...base} className={className}><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="M3 7l9 6 9-6" /></svg>
);
export const Phone = ({ className }: P) => (
  <svg {...base} className={className}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z" /></svg>
);
export const Download = ({ className }: P) => (
  <svg {...base} className={className}><path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" /></svg>
);
export const External = ({ className }: P) => (
  <svg {...base} width={15} height={15} className={className}><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" /></svg>
);
export const Check = ({ className }: P) => (
  <svg {...base} className={className}><path d="M5 12.5l4.5 4.5L19 7" /></svg>
);
