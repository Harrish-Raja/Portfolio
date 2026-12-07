import { motion } from "framer-motion";
import { ArrowRight, FileText, Mail, MapPin } from "lucide-react";
import { intro, profile } from "../data/profile";
import { ease } from "../lib/motion";
import { GithubIcon, LinkedinIcon } from "../components/ui/Icons";

const up = (d: number) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease } });

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40" aria-labelledby="hero-title">
      <div className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-gold/10 blur-[120px]" aria-hidden="true" />
      <div className="page grid items-center gap-14 md:grid-cols-2">
        <div>
          <motion.p {...up(0.1)} className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-[13.5px] font-medium text-gold-light">
            <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
            AI Engineer at LTM
          </motion.p>
          <motion.h1 {...up(0.2)} id="hero-title" className="mt-6 text-[clamp(2.6rem,6vw,4.4rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-snow">
            Hi, I'm <span className="text-gold">Harrish</span>
            <br />
            Raja D
          </motion.h1>
          <motion.p {...up(0.3)} className="mt-4 text-[clamp(1.2rem,2vw,1.5rem)] font-semibold text-soft">
            AI/ML Engineer
          </motion.p>
          <motion.p {...up(0.4)} className="mt-5 max-w-lg text-[16.5px] leading-relaxed text-soft">
            {intro}
          </motion.p>
          <motion.div {...up(0.5)} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-gold">
              View my work <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <FileText size={17} aria-hidden="true" /> View resume
            </a>
          </motion.div>
          <motion.div {...up(0.6)} className="mt-9 flex items-center gap-3">
            {[
              { label: "GitHub", href: profile.github, icon: <GithubIcon size={18} /> },
              { label: "LinkedIn", href: profile.linkedin, icon: <LinkedinIcon size={18} /> },
              { label: "Email", href: `mailto:${profile.email}`, icon: <Mail size={18} aria-hidden="true" /> },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-hair text-soft transition hover:border-gold/60 hover:text-gold-light"
              >
                {s.icon}
              </a>
            ))}
            <span className="ml-2 inline-flex items-center gap-1.5 text-[14px] text-mute">
              <MapPin size={15} aria-hidden="true" /> {profile.location}
            </span>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2, ease }} className="relative mx-auto w-full max-w-[440px]">
          <div className="absolute -inset-3 rotate-3 rounded-[36px] border border-gold/30" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-panel shadow-2xl shadow-black/50">
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} width={1600} height={1300} className="h-full w-full object-cover object-[50%_30%]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
