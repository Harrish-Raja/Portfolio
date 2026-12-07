import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { about } from "../data/profile";
import { Reveal } from "../components/ui/Reveal";
import { Title } from "../components/ui/Title";

const icons = [<MapPin key="m" size={20} />, <Briefcase key="b" size={20} />, <GraduationCap key="g" size={20} />];

export function About() {
  return (
    <section id="about" className="py-20 md:py-28" aria-label="About me">
      <div className="page grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <Title kicker="About me" title="Turning AI ideas into working products" />
          <div className="-mt-4 space-y-5 text-[16.5px] leading-relaxed text-soft">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="grid content-center gap-4">
          {about.facts.map((f, i) => (
            <Reveal key={f.k} delay={i * 0.08}>
              <div className="card flex items-center gap-5 p-5 transition hover:border-gold/40">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold/10 text-gold" aria-hidden="true">
                  {icons[i]}
                </span>
                <div>
                  <p className="text-[13px] text-mute">{f.k}</p>
                  <p className="text-[16px] font-semibold text-snow">{f.v}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
