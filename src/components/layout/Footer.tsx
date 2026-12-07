import { profile } from "../../data/profile";

export function Footer() {
  return (
    <footer className="border-t border-hair">
      <div className="page flex flex-col items-center justify-between gap-3 py-8 text-[14px] text-mute sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <a href="#top" className="hover:text-gold-light">Back to top ↑</a>
      </div>
    </footer>
  );
}
