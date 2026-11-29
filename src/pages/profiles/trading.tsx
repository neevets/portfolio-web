import { motion } from "framer-motion";
import { ArrowRight, ClipboardCheck, Droplets, Layers, Mail, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SEOHead } from "@/components/ui/seo-head";
import { ComeBack } from "@/components/layout/come-back";
import { CandleChart } from "@/components/art/candle-chart";
import type { Profile } from "@/data/profiles";
import { fadeUp, revealOnScroll } from "@/lib/motion";
import { useScrollTop } from "@/lib/use-scroll-top";

const icons: LucideIcon[] = [Layers, Droplets, ShieldCheck, ClipboardCheck];

const steps = [
  { title: "Plan", text: "Define the bias, the levels and the conditions before the session starts." },
  { title: "Execute", text: "Take only the setups that match the plan, with the risk set in advance." },
  { title: "Review", text: "Journal every trade and learn from the ones that did not go as expected." },
];

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0969da] focus-visible:ring-offset-2";

const TradingPage = ({ profile }: { profile: Profile }) => {
  useScrollTop(profile.slug);

  return (
    <>
      <SEOHead
        title={`Neevets: ${profile.title}`}
        description={profile.seoDescription}
        path={`/${profile.slug}`}
      />
      <div data-custom-type className="min-h-screen bg-white font-dev text-[#1f2328]">
        <header className="border-b border-[#d1d9e0]">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
            <p className="text-base font-semibold">
              Neevets <span className="font-normal text-[#59636e]">/ {profile.title}</span>
            </p>
            <a
              href="mailto:contact@neevets.com"
              className={`${buttonBase} border border-[#d1d9e0] bg-white text-[#1f2328] hover:bg-[#f6f8fa]`}
              aria-label="Send an email to contact@neevets.com"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Contact</span>
            </a>
          </div>
        </header>

        <main>
          <section className="mx-auto max-w-4xl px-4 pt-16 pb-12 text-center sm:px-6 sm:pt-24">
            <motion.p
              {...fadeUp(0)}
              className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[#d1d9e0] bg-[#f6f8fa] px-3 py-1 text-xs font-medium text-[#59636e]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#1f883d]" aria-hidden="true" />
              {profile.eyebrow}
            </motion.p>
            <motion.h1
              {...fadeUp(0.1)}
              className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl"
              style={{ lineHeight: 1.08 }}
            >
              {profile.headline}
            </motion.h1>
            <motion.p {...fadeUp(0.2)} className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#59636e] sm:text-xl">
              {profile.description}
            </motion.p>
            <motion.div {...fadeUp(0.3)} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="mailto:contact@neevets.com" className={`${buttonBase} bg-[#1f883d] text-white hover:bg-[#1a7f37]`}>
                Get in touch
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#framework" className={`${buttonBase} border border-[#d1d9e0] bg-white hover:bg-[#f6f8fa]`}>
                See the framework
              </a>
            </motion.div>
          </section>

          <section className="mx-auto max-w-5xl px-4 pb-20 sm:px-6 sm:pb-28">
            <motion.div
              {...revealOnScroll()}
              className="overflow-hidden rounded-xl border border-[#30363d] bg-[#0d1117] shadow-[0_24px_60px_-20px_rgba(31,35,40,0.45)]"
            >
              <div className="flex items-center gap-2 border-b border-[#30363d] px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-[#f85149]" aria-hidden="true" />
                <span className="h-3 w-3 rounded-full bg-[#d29922]" aria-hidden="true" />
                <span className="h-3 w-3 rounded-full bg-[#3fb950]" aria-hidden="true" />
                <p className="ml-3 font-mono text-xs text-[#8b949e]">Market structure - illustrative example</p>
              </div>
              <div className="p-3 sm:p-6">
                <CandleChart />
              </div>
            </motion.div>
          </section>

          <section id="framework" className="border-t border-[#d1d9e0] bg-[#f6f8fa] px-4 py-20 sm:px-6 sm:py-28" style={{ scrollMarginTop: "1rem" }}>
            <div className="mx-auto max-w-5xl">
              <motion.h2 {...revealOnScroll()} className="mb-12 text-center text-3xl font-semibold tracking-tight sm:text-5xl">
                The framework
              </motion.h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {profile.highlights.map((highlight, index) => {
                  const Icon = icons[index % icons.length];

                  return (
                    <motion.article
                      key={highlight.title}
                      {...revealOnScroll()}
                      className="rounded-xl border border-[#d1d9e0] bg-white p-6 sm:p-8"
                    >
                      <span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#d1d9e0] bg-[#f6f8fa] text-[#1f883d]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mb-2 text-xl font-semibold">{highlight.title}</h3>
                      <p className="text-base leading-relaxed text-[#59636e]">{highlight.text}</p>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="px-4 py-20 sm:px-6 sm:py-28">
            <div className="mx-auto max-w-5xl">
              <motion.h2 {...revealOnScroll()} className="mx-auto mb-14 max-w-3xl text-center text-3xl font-semibold tracking-tight sm:text-5xl">
                Process comes first, setups second
              </motion.h2>
              <div className="grid gap-8 sm:grid-cols-3">
                {steps.map((step, index) => (
                  <motion.div key={step.title} {...revealOnScroll()} className="border-t border-[#d1d9e0] pt-6">
                    <p className="mb-3 font-mono text-sm font-semibold text-[#1f883d]">0{index + 1}</p>
                    <h3 className="mb-2 text-xl font-semibold">{step.title}</h3>
                    <p className="text-base leading-relaxed text-[#59636e]">{step.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="px-4 pb-20 sm:px-6">
            <motion.div
              {...revealOnScroll()}
              className="mx-auto max-w-4xl rounded-2xl border border-[#d1d9e0] bg-[#f6f8fa] px-6 py-12 text-center sm:px-12 sm:py-16"
            >
              <h2 className="mb-4 text-3xl font-semibold tracking-tight sm:text-4xl">Interested in how I trade?</h2>
              <p className="mx-auto mb-8 max-w-lg text-base text-[#59636e] sm:text-lg">
                Send me a message and tell me what you would like to know.
              </p>
              <a href="mailto:contact@neevets.com" className={`${buttonBase} bg-[#1f883d] text-white hover:bg-[#1a7f37]`}>
                Get in touch
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>
          </section>

          <ComeBack
            wrapperClassName="pt-0"
            className="border border-[#d1d9e0] bg-white text-[#1f2328] hover:bg-[#f6f8fa] focus-visible:ring-[#0969da] focus-visible:ring-offset-white"
          />
        </main>

        <footer className="border-t border-[#d1d9e0] py-8 text-center text-xs text-[#59636e]">
          Trading content is educational and is not financial advice.
        </footer>
      </div>
    </>
  );
};

export default TradingPage;
