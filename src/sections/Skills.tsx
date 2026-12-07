import { BrainCircuit, Code2, Rocket, Sparkles } from "lucide-react";
import { capabilities } from "../data/profile";
import { Reveal } from "../components/ui/Reveal";
import { Title } from "../components/ui/Title";

const icons = [<Sparkles key="a" size={22} />, <BrainCircuit key="b" size={22} />, <Code2 key="c" size={22} />, <Rocket key="d" size={22} />];

export function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28" aria-label="Skills">
      <div className="page">
        <Title kicker="Skills" title="What I work with" center />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.07}>
              <div className="card h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/40">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/10 text-gold" aria-hidden="true">
                  {icons[i]}
                </span>
                <h3 className="mt-5 text-[18px] font-bold text-snow">{c.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {c.items.map((s) => (
                    <span key={s} className="chip">{s}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
