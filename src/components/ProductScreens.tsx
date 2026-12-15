/* Small product screens built from each product's real content.
   They sit on the case painting in the tiles and in the case modal. */

const CARD = "rounded-card bg-white text-left";
const FLOAT = (tint: string) => ({
  boxShadow: `0 0 0 1px rgb(38 32 22 / 0.08), 0 2px 2px rgb(38 32 22 / 0.04), 0 20px 40px -16px ${tint}`,
});
const SOLID = "bg-[linear-gradient(180deg,#2f2e2a,#1f1e1b)]";

export function VerdictCard({ className = "" }: { className?: string }) {
  const risks: [string, string][] = [
    ["No documented risk process", "Risk register, reviewed each quarter"],
    ["Records not kept for the system’s life", "Retention policy on audit logs"],
    ["No named oversight", "A named reviewer signs each release"],
  ];
  const u = "text-ink underline decoration-1 underline-offset-[3px]";
  return (
    <div className={`${CARD} w-[520px] max-w-full overflow-clip ${className}`} style={FLOAT("rgb(6 11 22 / 0.45)")}>
      <div className="flex items-center justify-between border-b-[0.5px] border-line px-5 py-3.5">
        <span className="font-mono text-micro tracking-[0.02em] text-muted">Article 9 · Sample</span>
        <span className="flex items-center gap-1.5 text-[12px] leading-4 text-muted">
          <span className="size-1.5 rounded-full bg-signal" />3 risks, 3 controls
        </span>
      </div>
      <p className="px-5 pt-4 pb-[18px] text-note text-muted">
        Providers shall <span className={`${u} decoration-signal`}>establish and document a risk management process</span> for the system, and shall <span className={u}>keep records of its operation</span> for as long as it is in use. <span className={u}>A named person shall oversee</span> each release before it reaches users.
      </p>
      <div className="flex flex-col border-t-[0.5px] border-line bg-cream px-5 pt-3 pb-1">
        <p className="pb-1.5 text-[12px] leading-4 font-medium text-muted">Risks that bind</p>
        {risks.map(([r, c]) => (
          <div key={r} className="flex items-baseline gap-3 border-t-[0.5px] border-line py-[9px] text-meta leading-[18px] max-sm:flex-col max-sm:gap-0.5">
            <span className="w-[210px] shrink-0 font-medium text-ink">{r}</span>
            <span className="text-muted">→ {c}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3 border-t-[0.5px] border-line bg-cream px-5 py-3">
        <span className="font-mono text-micro text-muted max-sm:hidden">Library-backed · every answer bound</span>
        <span className={`flex h-7 items-center rounded-full px-3 text-[12px] leading-4 font-medium text-white shadow-solid ${SOLID}`}>Sent to the reviewer</span>
      </div>
    </div>
  );
}

export function MurmurPlayer({ className = "" }: { className?: string }) {
  return (
    <div className={`${CARD} flex w-[250px] flex-col gap-3.5 p-4 ${className}`} style={FLOAT("rgb(30 20 10 / 0.45)")}>
      <div className="flex items-center justify-between">
        <span className="text-[12px] leading-4 font-medium">Murmur Studio</span>
        <span className="font-mono text-[10px] leading-[14px] text-muted">Mon 14 Dec</span>
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-[22px] leading-[26px] font-medium tracking-[-0.02em]">Morning.</span>
        <span className="text-[12px] leading-4 text-muted">Pick up Slow start where you left it.</span>
      </div>
      <svg className="h-7 w-full" viewBox="0 0 206 28" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 14 C 13 4, 26 4, 39 14 S 65 24, 78 14 S 104 4, 117 14 S 143 24, 156 14 S 182 4, 206 14" fill="none" stroke="#d5d2ce" strokeWidth="1.5" />
        <path d="M0 14 C 13 4, 26 4, 39 14 S 65 24, 78 14 S 104 4, 117 14" fill="none" stroke="#1f1e1b" strokeWidth="1.5" />
        <circle cx="117" cy="14" r="3.5" fill="#1f1e1b" />
      </svg>
      <div className="flex items-center gap-2.5 rounded-[10px] bg-cream p-2 shadow-[0_0_0_0.5px_rgb(38_32_22/0.14)]">
        <span className={`grid size-7 shrink-0 place-items-center rounded-full ${SOLID}`}>
          <svg className="size-2.5" viewBox="0 0 10 10" aria-hidden="true"><path d="M2.5 1.5v7M7.5 1.5v7" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </span>
        <span className="flex flex-1 flex-col">
          <span className="text-[12px] leading-4 font-medium">Slow start</span>
          <span className="text-micro leading-[14px] text-muted">Piano · Focus · Vinyl</span>
        </span>
        <span className="font-mono text-[10px] leading-[14px] whitespace-nowrap text-muted">2:00 loop</span>
      </div>
    </div>
  );
}

export function MorrowPuzzle({ className = "" }: { className?: string }) {
  const top = ["ink", "ring", "focus", "ring", "ink"] as const;
  return (
    <div className={`${CARD} flex w-[250px] flex-col gap-3.5 p-4 ${className}`} style={FLOAT("rgb(10 24 16 / 0.45)")}>
      <div className="flex items-center justify-between">
        <span className="text-meta leading-4 font-semibold tracking-[-0.01em]">morrow</span>
        <span className="font-mono text-[10px] leading-[14px] text-muted">New set in 09:17:11</span>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex gap-1.5">
          {top.map((t, i) => (
            <span
              key={i}
              className={`size-9 shrink-0 rounded-lg ${
                t === "ink" ? `${SOLID} shadow-[inset_0_1px_0_rgb(255_255_255/0.12)]` : t === "focus" ? "bg-white shadow-[0_0_0_1.5px_#2f6fb0]" : "bg-white shadow-[0_0_0_0.5px_rgb(38_32_22/0.22),0_1px_1px_rgb(38_32_22/0.04)]"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-1.5">
          {Array.from({ length: 5 }, (_, i) => <span key={i} className="size-9 shrink-0 rounded-lg bg-well shadow-[0_0_0_0.5px_rgb(38_32_22/0.14)]" />)}
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="text-small leading-5 font-[550]">Quint</span>
          <span className="flex h-5 items-center rounded-tag px-[7px] text-micro leading-[14px] font-medium text-signal shadow-[inset_0_0_0_0.5px_rgb(47_111_176/0.36)]">Free today</span>
        </div>
        <span className="text-[12px] leading-4 text-muted">Find the five-letter word in six tries.</span>
      </div>
    </div>
  );
}

const SWATCH = ["#3B2A22", "#6B3F2A", "#A65F34", "#C98A52", "#DDB07A", "#E9CFA6", "#8C6D6A", "#5E5A6E"];

export function StudioKit({ className = "" }: { className?: string }) {
  const levels: [string, string, boolean][] = [["Low", "20 colours", false], ["Medium", "29 colours", true], ["High", "41 colours", false]];
  return (
    <div className={`${CARD} flex w-[250px] flex-col gap-3 p-4 ${className}`} style={FLOAT("rgb(30 12 20 / 0.45)")}>
      <div className="flex items-center justify-between">
        <span className="text-[12px] leading-4 font-medium">Adamass Studio</span>
        <span className="font-mono text-[10px] leading-[14px] text-muted">A4 kit</span>
      </div>
      <span className="text-lead leading-[22px] font-[550] tracking-[-0.015em]">The Shell Stair</span>
      <div className="flex rounded-full bg-well p-0.5 shadow-well">
        {levels.map(([l, n, on]) => (
          <span key={l} className={`flex flex-1 flex-col items-center rounded-full py-1 ${on ? "bg-white shadow-edge" : ""}`}>
            <span className={`text-micro leading-[14px] font-medium ${on ? "text-ink" : "text-muted"}`}>{l}</span>
            <span className={`text-[9px] leading-3 ${on ? "text-muted" : "text-faint"}`}>{n}</span>
          </span>
        ))}
      </div>
      <div className="flex gap-[5px]">
        {SWATCH.map((c, i) => (
          <span key={c} className={`grid size-[22px] place-items-center rounded-full text-[9px] font-medium ${i === 4 || i === 5 ? "text-ink" : "text-white"}`} style={{ backgroundColor: c }}>
            {i + 1}
          </span>
        ))}
      </div>
      <span className="text-micro leading-[15px] text-muted">232 numbered areas, merged from 1,216 patches</span>
    </div>
  );
}

export const SCREENS: Record<string, (p: { className?: string }) => React.JSX.Element> = {
  "compliance-slm": VerdictCard,
  murmur: MurmurPlayer,
  morrow: MorrowPuzzle,
  "paint-by-numbers": StudioKit,
};
