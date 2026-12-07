import { Check, Flame, MapPin } from "lucide-react";
import { cn } from "../lib/cn";

/**
 * Illustrative product interfaces, built in code (no images). They show how
 * each project works; values in them are sample data, labelled as such.
 */

const queue = [
  { id: "INC-2193", type: "Credential phishing", due: "5h", harm: 0.91, level: "High" },
  { id: "INC-2188", type: "Ransomware", due: "11h", harm: 0.84, level: "High" },
  { id: "INC-2177", type: "Misdirected email", due: "1d", harm: 0.52, level: "Medium" },
  { id: "INC-2170", type: "Lost device", due: "2d", harm: 0.23, level: "Low" },
];

const steps = ["Risk assessed", "Procedure retrieved", "Report drafted", "Awaiting DPO decision"];

export function BreachWatchMock() {
  return (
    <div className="overflow-hidden rounded-[20px] border border-white/10 bg-[#0a0a0c] text-left shadow-[0_40px_120px_-30px_rgba(212,175,55,0.25)]">
      <div className="relative flex h-10 items-center border-b border-white/[0.06] px-4">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <p className="absolute left-1/2 -translate-x-1/2 text-[11px] text-mute">BreachWatch AI · Incident queue</p>
      </div>

      <div className="grid md:grid-cols-[170px_1fr_280px]">
        {/* sidebar */}
        <aside className="hidden border-r border-white/[0.06] p-4 md:block">
          {["Queue", "Decisions", "Audit trail", "Assistant"].map((s, i) => (
            <p key={s} className={cn("mb-1 rounded-lg px-3 py-2 text-[12px]", i === 0 ? "bg-white/[0.07] text-snow" : "text-mute")}>
              {s}
            </p>
          ))}
          <div className="mt-8 rounded-lg border border-white/[0.06] px-3 py-2">
            <p className="text-[10px] text-mute">Signed in as</p>
            <p className="text-[12px] text-snow">DPO</p>
          </div>
        </aside>

        {/* queue */}
        <div className="p-4 sm:p-5">
          <div className="mb-3 flex items-baseline justify-between">
            <p className="text-[13px] font-semibold text-snow">Ranked by reporting deadline</p>
            <p className="text-[10.5px] text-mute">4 open</p>
          </div>
          <ul className="space-y-2">
            {queue.map((q, i) => (
              <li
                key={q.id}
                className={cn(
                  "grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl border px-3 py-2.5",
                  i === 0 ? "border-gold/40 bg-gold/[0.06]" : "border-white/[0.06] bg-white/[0.02]",
                )}
              >
                <div className="min-w-0">
                  <p className="truncate text-[12px] text-snow">
                    <span className="font-mono text-[10.5px] text-mute">{q.id}</span>  {q.type}
                  </p>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                    <div className="h-full rounded-full bg-gradient-brand" style={{ width: `${q.harm * 100}%` }} />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-medium text-snow">due {q.due}</p>
                  <p className={cn("text-[10px]", q.level === "High" ? "text-snow" : q.level === "Medium" ? "text-soft" : "text-mute")}>{q.level}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* detail */}
        <div className="border-t border-white/[0.06] p-4 sm:p-5 md:border-l md:border-t-0">
          <p className="text-[10.5px] text-mute">INC-2193 · AI assessment</p>
          <div className="mt-3 flex items-center gap-4">
            <svg viewBox="0 0 44 44" className="h-14 w-14 -rotate-90" aria-hidden="true">
              <defs>
                <linearGradient id="ring" x1="0" x2="1">
                  <stop offset="0" stopColor="#a8822c" />
                  <stop offset="1" stopColor="#f3dfa2" />
                </linearGradient>
              </defs>
              <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
              <circle cx="22" cy="22" r="18" fill="none" stroke="url(#ring)" strokeWidth="4" strokeLinecap="round" strokeDasharray={`${0.91 * 113} 113`} />
            </svg>
            <div>
              <p className="text-[22px] font-semibold tracking-tight text-snow">0.91</p>
              <p className="text-[10.5px] text-mute">harm likelihood</p>
            </div>
          </div>
          <ul className="mt-4 space-y-2">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-2 text-[11.5px]">
                {i < 3 ? (
                  <Check size={13} className="text-snow" aria-hidden="true" />
                ) : (
                  <span className="mx-[3px] h-[7px] w-[7px] animate-pulse rounded-full bg-snow" aria-hidden="true" />
                )}
                <span className={i < 3 ? "text-soft" : "text-snow"}>{s}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-lg bg-white/[0.04] px-3 py-2 text-[10.5px] leading-relaxed text-mute">
            Grounded in <span className="text-soft">Breach Response Procedure §3.2</span>
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <span className="rounded-full bg-gold py-1.5 text-center text-[11px] font-medium text-black">Approve</span>
            <span className="rounded-full border border-white/10 py-1.5 text-center text-[11px] text-soft">Return</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LoanMock() {
  const angle = -90 + 0.18 * 180; // risk score 0.18 on a half-circle gauge
  return (
    <div className="flex h-full flex-col items-center justify-center pt-4">
      <svg viewBox="0 0 200 116" className="w-[64%] max-w-[210px]" aria-hidden="true">
        <defs>
          <linearGradient id="gauge" x1="0" x2="1">
            <stop offset="0" stopColor="#f3dfa2" />
            <stop offset="1" stopColor="#5a4a1f" />
          </linearGradient>
        </defs>
        <path d="M 16 100 A 84 84 0 0 1 184 100" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="14" strokeLinecap="round" />
        <path d="M 16 100 A 84 84 0 0 1 184 100" fill="none" stroke="url(#gauge)" strokeWidth="14" strokeLinecap="round" opacity=".9" />
        <g transform={`rotate(${angle} 100 100)`}>
          <line x1="100" y1="100" x2="100" y2="34" stroke="#f5f5f7" strokeWidth="3" strokeLinecap="round" />
        </g>
        <circle cx="100" cy="100" r="7" fill="#f5f5f7" />
      </svg>
      <p className="mt-3 text-[13px] text-snow">Credit risk · <span className="text-soft">Low</span></p>
      <div className="mt-3 flex gap-2 text-[10.5px]">
        <span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-soft">Auto-priced</span>
        <span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-soft">Policy cited</span>
      </div>
    </div>
  );
}

export function LearningMock() {
  const nodes = [
    { x: 40, y: 120, done: true },
    { x: 100, y: 70, done: true },
    { x: 165, y: 105, done: true },
    { x: 225, y: 55, done: false },
    { x: 280, y: 90, done: false },
  ];
  const d = nodes.map((n, i) => `${i ? "L" : "M"} ${n.x} ${n.y}`).join(" ");
  return (
    <div className="flex h-full flex-col items-center justify-center px-6">
      <svg viewBox="0 0 320 160" className="w-full max-w-[300px]" aria-hidden="true">
        <defs>
          <linearGradient id="path" x1="0" x2="1">
            <stop offset="0" stopColor="#a8822c" />
            <stop offset=".6" stopColor="#e9c96a" />
            <stop offset=".61" stopColor="rgba(255,255,255,0.12)" />
          </linearGradient>
        </defs>
        <path d={d} fill="none" stroke="url(#path)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {nodes.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={i === 3 ? 10 : 8} fill={n.done ? "#d4af37" : "#141416"} stroke={n.done ? "none" : i === 3 ? "#f5f5f7" : "rgba(255,255,255,0.2)"} strokeWidth="2" />
        ))}
      </svg>
      <div className="mt-2 w-full max-w-[260px]">
        <div className="flex justify-between text-[10.5px] text-mute">
          <span>Level 3 · RAG</span>
          <span className="inline-flex items-center gap-1 text-soft">
            <Flame size={11} aria-hidden="true" /> streak
          </span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
          <div className="h-full w-[62%] rounded-full bg-gradient-brand" />
        </div>
      </div>
    </div>
  );
}

export function PotholeMock() {
  return (
    <div className="relative h-full overflow-hidden">
      {/* road */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,#2a2a2e,#0c0c0e_70%)]" />
      <div className="absolute bottom-0 left-1/2 h-[70%] w-px -translate-x-1/2 bg-[repeating-linear-gradient(to_bottom,rgba(255,255,255,0.35)_0_14px,transparent_14px_30px)] [transform:perspective(200px)_rotateX(45deg)]" />
      <div className="absolute left-[30%] top-[52%] h-10 w-20 rounded-[50%] bg-black/70 blur-[2px]" />
      {/* detection box */}
      <div className="absolute left-[26%] top-[44%] h-[74px] w-[112px] rounded-md border-2 border-gold">
        <span className="absolute -top-6 left-0 rounded bg-gold px-1.5 py-0.5 font-mono text-[10px] font-medium text-black">pothole 0.92</span>
      </div>
      <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[10px] text-soft backdrop-blur">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-snow" aria-hidden="true" /> LIVE · YOLOv5
      </div>
      <div className="absolute bottom-4 right-4 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] text-soft backdrop-blur">
        <MapPin size={10} aria-hidden="true" /> 13.08°N 80.27°E
      </div>
    </div>
  );
}
