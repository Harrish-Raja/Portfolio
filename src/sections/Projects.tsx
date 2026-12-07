import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { projects, type Project } from "../data/profile";
import { BreachWatchMock, LearningMock, LoanMock, PotholeMock } from "../components/Mockups";
import { Reveal } from "../components/ui/Reveal";
import { Title } from "../components/ui/Title";
import { cn } from "../lib/cn";

function Image({ id, wide }: { id: Project["id"]; wide?: boolean }) {
  const map: Record<Project["id"], ReactNode> = {
    breachwatch: (
      <div className="absolute left-4 top-1/2 w-[1000px] origin-left -translate-y-1/2 scale-[0.32] sm:left-6 sm:scale-[0.62] lg:scale-[0.5]">
        <BreachWatchMock />
      </div>
    ),
    loanserve: <LoanMock />,
    learning: <LearningMock />,
    pothole: <PotholeMock />,
  };
  return <div className={cn("relative overflow-hidden bg-panel2", wide ? "h-60 sm:h-80 lg:h-full lg:min-h-[360px]" : "h-56")}>{map[id]}</div>;
}

function Card({ p, wide }: { p: Project; wide?: boolean }) {
  return (
    <article className={cn("card group flex h-full flex-col overflow-hidden transition duration-300 hover:border-gold/40", wide && "lg:grid lg:grid-cols-2")}>
      <Image id={p.id} wide={wide} />
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[13px] font-semibold text-gold">{p.category}</span>
          <span className="text-[13px] text-mute">{p.year}</span>
        </div>
        <h3 className={cn("mt-2 font-bold tracking-tight text-snow", wide ? "text-[28px]" : "text-[22px]")}>{p.title}</h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-soft">{p.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {p.stack.slice(0, wide ? 7 : 4).map((s) => (
            <span key={s} className="chip">{s}</span>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-5 border-t border-hair pt-5 text-[14px] font-semibold">
          {p.links.map((l) =>
            l.href ? (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-gold-light hover:text-gold">
                {l.label} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ) : (
              <span key={l.label} className="font-medium text-mute">{l.label} · coming soon</span>
            ),
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [first, ...rest] = projects;
  return (
    <section id="projects" className="py-20 md:py-28" aria-label="Projects">
      <div className="page">
        <Title kicker="Projects" title="Things I've built" sub="A few projects I'm proud of, from enterprise AI platforms to published research." center />
        <Reveal>
          <Card p={first} wide />
        </Reveal>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.07}>
              <Card p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
