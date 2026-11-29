import { motion } from "framer-motion";
import { ArrowUpRight, Scissors } from "lucide-react";
import { SEOHead } from "@/components/ui/seo-head";
import { ComeBack } from "@/components/layout/come-back";
import type { Profile } from "@/data/profiles";
import { fadeUp, revealOnScroll } from "@/lib/motion";
import { useScrollTop } from "@/lib/use-scroll-top";

const goldButton =
  "inline-flex items-center justify-center gap-2 bg-[#C9A24B] px-6 py-3 text-sm font-bold tracking-wider text-[#0A0A0A] uppercase transition-colors duration-300 hover:bg-[#E3C16F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E3C16F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]";

const darkButton =
  "inline-flex items-center justify-center gap-2 bg-[#0A0A0A] px-6 py-3 text-sm font-bold tracking-wider text-white uppercase transition-colors duration-300 hover:bg-[#262626] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2";

const BarberPole = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 60 180" className={className} aria-hidden="true">
    <defs>
      <clipPath id="barber-pole-clip">
        <rect x="14" y="22" width="32" height="136" rx="16" />
      </clipPath>
    </defs>
    <rect x="14" y="22" width="32" height="136" rx="16" fill="#fff" />
    <g clipPath="url(#barber-pole-clip)">
      {[-20, 20, 60, 100, 140].map((offset) => (
        <g key={offset} transform={`translate(0 ${offset})`}>
          <polygon points="0,10 60,-14 60,2 0,26" fill="#D62828" />
          <polygon points="0,26 60,2 60,18 0,42" fill="#1D4E89" />
        </g>
      ))}
    </g>
    <rect x="14" y="22" width="32" height="136" rx="16" fill="none" stroke="#0A0A0A" strokeWidth="3" />
    <rect x="10" y="10" width="40" height="14" rx="6" fill="#0A0A0A" />
    <rect x="10" y="156" width="40" height="14" rx="6" fill="#0A0A0A" />
  </svg>
);

const BarberPage = ({ profile }: { profile: Profile }) => {
  useScrollTop(profile.slug);

  return (
    <>
      <SEOHead
        title={`Neevets: ${profile.title}`}
        description={profile.seoDescription}
        path={`/${profile.slug}`}
      />
      <div data-custom-type className="min-h-screen bg-[#0A0A0A] font-archivo text-white">
        <header className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 py-6 sm:px-6">
          <nav aria-label="Page sections" className="hidden gap-6 text-xs font-bold tracking-widest uppercase sm:flex">
            <a href="#services" className="hover:text-[#C9A24B]">Services</a>
            <a href="#booking" className="hover:text-[#C9A24B]">Booking</a>
          </nav>
          <p className="col-start-2 text-center font-rye text-3xl text-[#C9A24B] sm:text-5xl">Neevets</p>
          <div className="col-start-3 flex justify-end">
            <a
              href="mailto:contact@neevets.com"
              className="border border-[#C9A24B] px-3 py-2 text-[10px] font-bold tracking-widest whitespace-nowrap text-[#C9A24B] uppercase transition-colors sm:px-4 sm:text-xs hover:bg-[#C9A24B] hover:text-[#0A0A0A]"
              aria-label="Send an email to contact@neevets.com"
            >
              Book now
            </a>
          </div>
        </header>

        <main>
          <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-10 pb-20 sm:px-6 md:grid-cols-2 md:pt-16 md:pb-28">
            <motion.div {...fadeUp(0.1)} className="flex justify-center">
              <div className="-rotate-3 bg-[#F2C230] p-8 text-[#0A0A0A] shadow-[10px_10px_0_0_#C9A24B] sm:p-10">
                <div className="flex items-center gap-6">
                  <BarberPole className="h-40 w-auto sm:h-52" />
                  <p className="text-4xl leading-none font-black uppercase sm:text-6xl">
                    Clean
                    <br />
                    cuts
                  </p>
                </div>
              </div>
            </motion.div>
            <div className="text-center md:text-left">
              <motion.p {...fadeUp(0)} className="mb-4 text-xs font-bold tracking-[0.3em] text-[#C9A24B] uppercase">
                {profile.eyebrow}
              </motion.p>
              <motion.h1
                {...fadeUp(0.15)}
                className="text-4xl font-black uppercase sm:text-6xl"
                style={{ lineHeight: 1.02 }}
              >
                {profile.headline}
              </motion.h1>
              <motion.p {...fadeUp(0.25)} className="mt-5 text-base leading-relaxed text-white/70">
                {profile.description}
              </motion.p>
              <motion.div {...fadeUp(0.35)} className="mt-8">
                <a href="mailto:contact@neevets.com" className={goldButton}>
                  Book now
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </motion.div>
            </div>
          </section>

          <section className="bg-[#9DC447] text-[#0A0A0A]">
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
              <motion.div {...revealOnScroll()} className="text-center md:text-left">
                <h2 className="text-3xl font-black uppercase sm:text-5xl" style={{ lineHeight: 1.05 }}>
                  Cut with detail, finish with style
                </h2>
                <p className="mx-auto mt-4 max-w-md text-base md:mx-0">
                  Every cut starts with a conversation and ends with a finish that looks right on you.
                </p>
                <a href="#services" className={`${darkButton} mt-6`}>
                  See services
                </a>
              </motion.div>
              <motion.div {...revealOnScroll(0.1)} className="flex justify-center">
                <div className="rotate-3 bg-[#0A0A0A] p-10 text-center text-white shadow-[8px_8px_0_0_#fff]">
                  <Scissors className="mx-auto h-16 w-16 text-[#C9A24B]" aria-hidden="true" />
                  <p className="mt-4 text-2xl font-black tracking-wider uppercase">Sharp tools</p>
                  <p className="text-2xl font-black tracking-wider text-[#C9A24B] uppercase">Steady hands</p>
                </div>
              </motion.div>
            </div>
          </section>

          <section id="services" className="px-4 py-20 sm:px-6 sm:py-28" style={{ scrollMarginTop: "1rem" }}>
            <div className="mx-auto max-w-6xl">
              <motion.h2 {...revealOnScroll()} className="mb-12 text-center text-3xl font-black uppercase sm:text-5xl">
                Services
              </motion.h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {profile.highlights.map((highlight, index) => (
                  <motion.article
                    key={highlight.title}
                    {...revealOnScroll()}
                    className="border border-[#C9A24B]/60 p-6 transition-colors duration-300 hover:border-[#C9A24B] hover:bg-[#C9A24B]/10"
                  >
                    <p className="mb-6 font-rye text-3xl text-[#C9A24B]">0{index + 1}</p>
                    <h3 className="mb-2 text-xl font-extrabold uppercase">{highlight.title}</h3>
                    <p className="text-sm leading-relaxed text-white/70">{highlight.text}</p>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          <section id="booking" className="bg-[#E7E7E7] text-[#0A0A0A]" style={{ scrollMarginTop: "1rem" }}>
            <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-28">
              <motion.div {...revealOnScroll()}>
                <BarberPole className="mx-auto mb-6 h-28 w-auto" />
                <h2 className="text-3xl font-black uppercase sm:text-5xl">Book an appointment</h2>
                <p className="mx-auto mt-4 max-w-md text-base">
                  You are closer than you think to looking great. Send a message and pick a time.
                </p>
                <a href="mailto:contact@neevets.com" className={`${darkButton} mt-8`}>
                  Book now
                </a>
              </motion.div>
            </div>
          </section>

          <section className="px-4 pt-16 text-center sm:px-6">
            <p className="font-rye text-4xl text-[#C9A24B] sm:text-6xl">Neevets</p>
            <a href="mailto:contact@neevets.com" className="mt-4 inline-block text-sm tracking-widest text-white/70 uppercase hover:text-[#C9A24B]">
              contact@neevets.com
            </a>
          </section>

          <ComeBack
            className="rounded-none border border-[#C9A24B] bg-transparent text-xs font-bold tracking-widest text-[#C9A24B] uppercase hover:bg-[#C9A24B] hover:text-[#0A0A0A] focus-visible:ring-[#E3C16F] focus-visible:ring-offset-[#0A0A0A]"
          />
        </main>
      </div>
    </>
  );
};

export default BarberPage;
