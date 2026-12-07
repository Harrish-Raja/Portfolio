import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Title({ kicker, title, sub, center }: { kicker: string; title: ReactNode; sub?: string; center?: boolean }) {
  return (
    <Reveal className={center ? "mx-auto mb-12 max-w-2xl text-center" : "mb-12 max-w-2xl"}>
      <p className="text-[14px] font-semibold text-gold">{kicker}</p>
      <h2 className="mt-2 text-[clamp(2rem,4vw,2.8rem)] font-bold tracking-[-0.02em] text-snow">{title}</h2>
      {sub && <p className="mt-3 text-[16px] leading-relaxed text-soft">{sub}</p>}
    </Reveal>
  );
}
