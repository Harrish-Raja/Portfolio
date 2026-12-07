import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, profile } from "../../data/profile";
import { cn } from "../../lib/cn";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-colors duration-300", scrolled || open ? "border-b border-hair bg-night/85 backdrop-blur-md" : "")}>
      <nav className="page flex h-[68px] items-center justify-between" aria-label="Primary">
        <a href="#top" className="text-[19px] font-extrabold tracking-tight text-snow">
          Harrish<span className="text-gold">.</span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {navItems.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className="text-[14.5px] font-medium text-soft transition-colors hover:text-gold-light">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-gold hidden !py-2 !text-[14px] md:inline-flex">
          Resume
        </a>
        <button type="button" onClick={() => setOpen((o) => !o)} className="text-snow md:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="page pb-6 md:hidden">
          {navItems.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block border-b border-hair py-3.5 text-[17px] font-medium text-snow">
                {n.label}
              </a>
            </li>
          ))}
          <li>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="block py-3.5 text-[17px] font-semibold text-gold">
              View resume
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
