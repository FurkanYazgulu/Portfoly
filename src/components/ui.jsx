const paths = {
  arrow: (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  diagonal: (
    <>
      <path d="M6 18 18 6" />
      <path d="M8 6h10v10" />
    </>
  ),
  down: (
    <>
      <path d="M12 4v15" />
      <path d="m6 13 6 6 6-6" />
    </>
  ),
  layout: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18m-13 4-2 2 2 2m8-4 2 2-2 2m-3-5-2 6" />
    </>
  ),
  server: (
    <>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01M12 7.5h5m-5 9h5" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  file: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
    </>
  ),
  download: (
    <>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="m7 10 5 5 5-5M12 15V3" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
};

export function Icon({ name, size = 19 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export const wrap = 'mx-auto w-full max-w-[1248px] px-6 md:px-10';
export const panel =
  'group relative overflow-hidden rounded-2xl border border-edge bg-[#111111]/92 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-[#161616]/95 hover:shadow-[0_14px_40px_-16px_rgba(255,255,255,0.14)]';
export const label = 'font-mono text-sm tracking-[0.18em] uppercase';
export const primary =
  'group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-white/25 bg-[#262626] px-6 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/45 hover:bg-[#333333] hover:shadow-[0_8px_24px_-8px_rgba(255,255,255,0.22)] disabled:opacity-50 cursor-pointer';
export const secondary =
  'group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-white/15 bg-surface/90 px-6 text-sm font-medium text-accent transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-[#1d1d1d] hover:text-white cursor-pointer';
export const pageSection = 'min-h-[calc(100vh-140px)] pt-32 pb-20 md:pt-40 md:pb-24';
export const field =
  'mt-2 min-h-12 w-full rounded-xl border border-edge bg-surface px-4 py-3 text-sm text-white placeholder:text-muted hover:border-white/25 focus:outline-none focus:border-white/45';

export function SectionHeading({ title }) {
  return (
    <div className="mb-8 md:mb-10">
      <h1 className="font-display text-[clamp(34px,5vw,57px)] leading-[1.02] font-semibold tracking-[-.058em] bg-gradient-to-r from-white via-white to-zinc-400 bg-clip-text text-transparent">
        {title}
      </h1>
    </div>
  );
}
