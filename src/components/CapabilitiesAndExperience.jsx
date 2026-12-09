import { CAPABILITIES, EXPERIENCE } from "../data/portfolioData";

export default function CapabilitiesAndExperience() {
  return (
    <>
      {/* Capabilities Section */}
      <section id="capabilities" className="border-b border-[#141413] bg-[#F3EFE6] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#2342FF]">
              02 // DISCIPLINES &amp; TOOLKIT
            </p>
            <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-[#141413] sm:text-5xl">
              Technical <span className="font-serif font-normal italic">Capabilities</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#43403B]">
              A balanced stack spanning interactive frontend craft, resilient backend services, and
              automated quality gates.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.code}
                className={`flex flex-col justify-between border border-[#141413] bg-[#FBF8F3] p-7 transition-all duration-200 hover:-translate-y-1 ${cap.accent}`}
              >
                <div>
                  <span
                    className={`inline-block px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${cap.badgeBg}`}
                  >
                    {cap.code}
                  </span>
                  <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-[#141413]">
                    {cap.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#43403B]">{cap.description}</p>
                </div>

                <ul className="mt-8 space-y-2.5 border-t border-[#141413]/15 pt-5">
                  {cap.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between font-mono text-xs text-[#141413]"
                    >
                      <span>{item}</span>
                      <span className="text-[#5C5953]" aria-hidden="true">
                        —
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Ledger */}
      <section id="experience" className="border-b border-[#141413] bg-[#FBF8F3] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4D29]">
                03 // CAREER LEDGER
              </p>
              <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-[#141413] sm:text-5xl">
                Work <span className="font-serif font-normal italic">Experience</span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#5C5953]">
              Partnering with product teams, founders, and design studios to take complex ideas from
              first commit to global scale.
            </p>
          </div>

          <div className="divide-y divide-[#141413] border-y border-[#141413]">
            {EXPERIENCE.map((item) => (
              <div
                key={`${item.company}-${item.period}`}
                className="grid grid-cols-1 gap-4 py-8 transition-colors hover:bg-[#F3EFE6]/60 md:grid-cols-12 md:items-baseline md:px-4"
              >
                <div className="font-mono text-xs font-medium uppercase tracking-widest text-[#5C5953] md:col-span-3">
                  {item.period}
                </div>
                <div className="md:col-span-4">
                  <h3 className="text-xl font-bold text-[#141413]">{item.role}</h3>
                  <p className="mt-0.5 font-serif text-lg italic text-[#FF4D29]">
                    {item.company} <span className="text-[#5C5953]">· {item.location}</span>
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-[#43403B] md:col-span-5">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
