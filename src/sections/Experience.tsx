import { Award } from "lucide-react";
import { journey, recognition } from "../data/profile";
import { Reveal } from "../components/ui/Reveal";
import { Title } from "../components/ui/Title";

export function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28" aria-label="Experience and education">
      <div className="page grid gap-14 lg:grid-cols-2">
        <div>
          <Title kicker="Experience & education" title="My journey" />
          <ol className="relative ml-2 border-l border-hair">
            {journey.map((j, i) => (
              <Reveal as="li" key={j.title} delay={i * 0.08} className="relative pb-10 pl-8 last:pb-0">
                <span className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 ${j.current ? "border-gold bg-gold" : "border-mute bg-night"}`} aria-hidden="true" />
                <p className="text-[13.5px] font-medium text-gold">{j.years}</p>
                <h3 className="mt-1 text-[19px] font-bold text-snow">{j.title}</h3>
                <p className="mt-1 text-[15px] text-soft">{j.org}</p>
              </Reveal>
            ))}
          </ol>
        </div>
        <div>
          <Title kicker="Recognition" title="Awards & certifications" />
          <div className="grid gap-4 sm:grid-cols-2">
            {recognition.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.07}>
                <div className="card h-full p-5 transition hover:border-gold/40">
                  <Award size={22} className="text-gold" aria-hidden="true" />
                  <p className="mt-4 text-[16px] font-bold text-snow">{r.title}</p>
                  <p className="mt-1 text-[14px] text-mute">{r.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
