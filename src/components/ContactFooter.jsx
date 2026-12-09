import { useState } from "react";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function ContactFooter() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="bg-[#141413] text-[#FBF8F3]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left Editorial Pitch */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D9FF3F]">
              04 // START A CONVERSATION
            </p>
            <h2 className="mt-3 text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
              Have an ambitious{" "}
              <span className="font-serif font-normal italic text-[#FF4D29]">idea?</span> Let&apos;s
              build it.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#B8B3AA]">
              Whether you need a principal-level engineer for a greenfield product, a design system
              overhaul, or advisory on testing &amp; architecture — my inbox is open.
            </p>

            {/* Direct Email Box */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF4D29] px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                {PROFILE.email}
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-full border border-[#FBF8F3]/25 px-5 py-3 font-mono text-xs uppercase tracking-wider text-[#FBF8F3] transition-colors hover:border-[#D9FF3F] hover:text-[#D9FF3F]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#D9FF3F]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Address
                  </>
                )}
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-10 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-widest text-[#B8B3AA]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#D9FF3F]"
              >
                GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#D9FF3F]"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.x}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#D9FF3F]"
              >
                X / Twitter <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Interactive Inquiry Form */}
          <div className="border border-[#FBF8F3]/20 bg-[#1D1D1B] p-6 sm:p-8 lg:col-span-6">
            {submitted ? (
              <div className="flex h-full min-h-[300px] flex-col items-start justify-center">
                <span className="rounded-full bg-[#D9FF3F] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#141413]">
                  Dispatch Received
                </span>
                <h3 className="mt-4 font-serif text-3xl italic text-[#FBF8F3]">
                  Thanks for reaching out.
                </h3>
                <p className="mt-2 text-sm text-[#B8B3AA]">
                  Your note has been staged. Connect this form to Formspree, Resend, or your own
                  Express endpoint to deliver live emails.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-full border border-[#FBF8F3]/30 px-5 py-2 font-mono text-xs uppercase tracking-wider text-[#FBF8F3] hover:border-[#FF4D29] hover:text-[#FF4D29]"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-widest text-[#B8B3AA]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jordan Vance"
                      className="mt-2 w-full border border-[#FBF8F3]/20 bg-[#141413] px-4 py-3 text-sm text-[#FBF8F3] placeholder-[#5C5953] focus:border-[#FF4D29] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-widest text-[#B8B3AA]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jordan@studio.io"
                      className="mt-2 w-full border border-[#FBF8F3]/20 bg-[#141413] px-4 py-3 text-sm text-[#FBF8F3] placeholder-[#5C5953] focus:border-[#FF4D29] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-widest text-[#B8B3AA]"
                  >
                    Project Brief / Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your timeline, goals, and what we're building..."
                    className="mt-2 w-full resize-none border border-[#FBF8F3]/20 bg-[#141413] px-4 py-3 text-sm text-[#FBF8F3] placeholder-[#5C5953] focus:border-[#FF4D29] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#D9FF3F] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-[#141413] transition-colors hover:bg-[#FF4D29] hover:text-white"
                >
                  Send Inquiry
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Colophon Bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#FBF8F3]/15 pt-8 font-mono text-[11px] uppercase tracking-widest text-[#7D786F] sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}. ALL RIGHTS RESERVED.
          </span>
          <span>SET IN INSTRUMENT SERIF, PLUS JAKARTA SANS &amp; JETBRAINS MONO</span>
        </div>
      </div>
    </footer>
  );
}
