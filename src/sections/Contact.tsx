import { Mail } from "lucide-react";
import { profile } from "../data/profile";
import { GithubIcon, LinkedinIcon } from "../components/ui/Icons";
import { Reveal } from "../components/ui/Reveal";

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28" aria-labelledby="contact-title">
      <div className="page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-gold/25 bg-gradient-to-br from-panel2 to-panel px-6 py-14 text-center sm:px-12 md:py-20">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[70%] -translate-x-1/2 rounded-full bg-gold/15 blur-[90px]" aria-hidden="true" />
            <p className="relative text-[14px] font-semibold text-gold">Contact</p>
            <h2 id="contact-title" className="relative mt-2 text-[clamp(2rem,5vw,3.2rem)] font-extrabold tracking-[-0.02em] text-snow">
              Let's work together
            </h2>
            <p className="relative mx-auto mt-4 max-w-md text-[16.5px] leading-relaxed text-soft">
              Have a project, a role or just want to say hi? My inbox is always open.
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${profile.email}`} className="btn-gold">
                <Mail size={17} aria-hidden="true" /> {profile.email}
              </a>
            </div>
            <div className="relative mt-6 flex justify-center gap-3">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-5">
                <LinkedinIcon size={17} /> LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-5">
                <GithubIcon size={17} /> GitHub
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
