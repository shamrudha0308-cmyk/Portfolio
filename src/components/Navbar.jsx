import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#141413]/15 bg-[#FBF8F3]/90 backdrop-blur-md">
      {/* Top micro-masthead bar */}
      <div className="border-b border-[#141413]/10 px-4 py-1.5 sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between font-mono text-[11px] uppercase tracking-widest text-[#5C5953]">
          <span>{PROFILE.edition}</span>
          <span className="hidden items-center gap-2 sm:inline-flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF4D29] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF4D29]" />
            </span>
            {PROFILE.availability}
          </span>
          <span>{PROFILE.location}</span>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8">
        <a
          href="#top"
          className="group flex items-baseline gap-2.5 focus:outline-none"
          aria-label="Back to top"
        >
          <span className="font-serif text-2xl italic tracking-tight text-[#141413] transition-colors group-hover:text-[#FF4D29]">
            {PROFILE.name}
          </span>
          <span className="hidden rounded-full border border-[#141413]/20 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#5C5953] sm:inline-block">
            Portfolio
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              className="group flex items-baseline gap-1.5 text-sm font-medium text-[#141413] transition-colors hover:text-[#FF4D29]"
            >
              <span className="font-mono text-[10px] text-[#5C5953] transition-colors group-hover:text-[#FF4D29]">
                0{idx + 1}
              </span>
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-[#141413] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FBF8F3] transition-all hover:-translate-y-0.5 hover:bg-[#FF4D29] sm:inline-flex"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#141413]/20 text-[#141413] transition-colors hover:border-[#141413] md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-[#141413]/15 bg-[#FBF8F3] px-4 py-6 md:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline justify-between border-b border-[#141413]/10 pb-3 font-serif text-2xl text-[#141413] hover:text-[#FF4D29]"
              >
                <span>{link.label}</span>
                <span className="font-mono text-xs text-[#5C5953]">0{idx + 1}</span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#FF4D29] px-5 py-3 text-sm font-semibold uppercase tracking-wider text-white"
            >
              Start a Conversation
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
