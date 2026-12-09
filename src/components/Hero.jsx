import { useEffect, useState } from "react";
import { ArrowDownRight, Check, Copy, Sparkles } from "lucide-react";
import { MARQUEE_ITEMS, PROFILE } from "../data/portfolioData";

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const formatTime = () => {
      try {
        const now = new Date();
        setLocalTime(
          new Intl.DateTimeFormat("en-US", {
            timeZone: PROFILE.timezone,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          }).format(now)
        );
      } catch {
        setLocalTime(new Date().toLocaleTimeString());
      }
    };
    formatTime();
    const timer = setInterval(formatTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="top" className="editorial-grid relative overflow-hidden border-b border-[#141413]">
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-20">
        {/* Editorial Kicker */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#141413]/15 pb-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#141413] bg-[#D9FF3F] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#141413]">
            <Sparkles className="h-3.5 w-3.5" />
            {PROFILE.role}
          </div>
          <div className="font-mono text-xs uppercase tracking-widest text-[#5C5953]">
            LOCAL TIME — <span className="font-semibold text-[#141413]">{localTime || "00:00:00"}</span> PST
          </div>
        </div>

        {/* Magazine Cover Spread */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="text-[clamp(3.1rem,8vw,6.8rem)] font-extrabold leading-[0.94] tracking-[-0.035em] text-[#141413]">
              Engineering{" "}
              <span className="font-serif font-normal italic text-[#FF4D29]">expressive</span>{" "}
              software with{" "}
              <span className="relative inline-block">
                <span className="relative z-10">precision</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 left-0 -z-0 h-4 w-full bg-[#D9FF3F] sm:h-6"
                />
              </span>{" "}
              <span className="font-serif font-normal italic">&amp; soul.</span>
            </h1>
          </div>

          <div className="flex flex-col justify-between gap-6 border-l-0 border-[#141413]/20 lg:col-span-4 lg:border-l lg:pl-8">
            <p className="text-base leading-relaxed text-[#43403B] sm:text-lg">
              {PROFILE.bioLead}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF4D29] px-6 py-3 text-sm font-semibold text-white shadow-[4px_4px_0px_#141413] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#141413] active:translate-x-0 active:translate-y-0"
              >
                Explore Selected Work
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-[#141413] bg-[#FBF8F3] px-5 py-3 font-mono text-xs font-medium uppercase tracking-wider text-[#141413] transition-colors hover:bg-[#141413] hover:text-[#FBF8F3]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#FF4D29]" />
                    Copied Email
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Email
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Editorial Metrics Strip */}
        <div className="mt-14 grid grid-cols-2 divide-y divide-[#141413]/15 border border-[#141413] bg-[#FBF8F3] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {PROFILE.stats.map((stat) => (
            <div key={stat.label} className="p-5 sm:p-6">
              <div className="font-serif text-4xl italic leading-none text-[#141413] sm:text-5xl">
                {stat.value}
              </div>
              <div className="mt-2 font-mono text-[11px] uppercase tracking-widest text-[#5C5953]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Kinetic Marquee Ticker */}
      <div className="border-t border-[#141413] bg-[#141413] py-3 text-[#FBF8F3] overflow-hidden">
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <div key={`${item}-${i}`} className="flex items-center">
              <span className="px-6 font-mono text-xs font-medium tracking-[0.2em]">
                {item}
              </span>
              <span className="text-[#FF4D29]" aria-hidden="true">
                ✦
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
