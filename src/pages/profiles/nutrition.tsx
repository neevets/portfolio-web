import { motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { SEOHead } from "@/components/ui/seo-head";
import { ComeBack } from "@/components/layout/come-back";
import type { Profile } from "@/data/profiles";
import { fadeUp, revealOnScroll } from "@/lib/motion";
import { useScrollTop } from "@/lib/use-scroll-top";

const faqs = [
  {
    question: "Do you recommend extreme diets?",
    answer: "No. The focus is on sustainable habits you can keep, not restrictive plans or quick fixes.",
  },
  {
    question: "How is the plan built?",
    answer: "Around your goals, your schedule and the food you actually enjoy, then adjusted as your routine changes.",
  },
  {
    question: "Is this a medical treatment?",
    answer:
      "No. It is general nutrition guidance and it does not replace the advice of a doctor or a registered healthcare professional.",
  },
  {
    question: "How do I get started?",
    answer: "Send me a message and tell me what you would like to achieve.",
  },
];

const bandWords = ["Recipes", "Habits", "Balance", "Energy", "Recipes", "Habits", "Balance", "Energy", "Recipes", "Habits"];

const principles = ["No extreme diets", "No quick fixes", "Just habits that stick"];

const pill =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-wider transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A1342] focus-visible:ring-offset-2";

const Plate = () => (
  <svg viewBox="0 0 400 400" className="mx-auto block h-auto w-full max-w-md" aria-hidden="true">
    <circle cx="200" cy="200" r="190" fill="#F6DE7A" />
    <circle cx="200" cy="200" r="140" fill="#FBF3E4" />
    <circle cx="200" cy="200" r="132" fill="none" stroke="#4A1342" strokeWidth="2" strokeDasharray="3 8" />
    <path d="M110 250 A90 90 0 0 1 290 250 Z" fill="#4A1342" />
    <circle cx="160" cy="165" r="38" fill="#7B9E5F" />
    <circle cx="160" cy="165" r="16" fill="#4F6B3A" />
    <circle cx="250" cy="170" r="30" fill="#E8604C" />
    <path d="M150 295 Q200 270 250 295" fill="none" stroke="#F6DE7A" strokeWidth="8" strokeLinecap="round" />
  </svg>
);

const NutritionPage = ({ profile }: { profile: Profile }) => {
  useScrollTop(profile.slug);

  return (
    <>
      <SEOHead
        title={`Neevets: ${profile.title}`}
        description={profile.seoDescription}
        path={`/${profile.slug}`}
      />
      <div data-custom-type className="min-h-screen bg-[#FBF3E4] font-dev text-[#4A1342]">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6 sm:px-6">
          <p className="font-fraunces text-2xl italic">
            Neevets <span className="text-sm not-italic tracking-[0.3em] uppercase opacity-70">Nutrition</span>
          </p>
          <a
            href="mailto:contact@neevets.com"
            className="inline-flex items-center justify-center rounded-full bg-[#4A1342] px-4 py-2 text-[11px] font-semibold tracking-wider whitespace-nowrap text-[#FBF3E4] uppercase transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A1342] focus-visible:ring-offset-2 sm:px-6 sm:py-3 sm:text-sm"
            aria-label="Send an email to contact@neevets.com"
          >
            Get in touch
          </a>
        </header>

        <main>
          <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-8 pb-16 sm:px-6 md:grid-cols-2 md:pt-16 md:pb-24">
            <div>
              <motion.p {...fadeUp(0)} className="mb-5 text-xs font-semibold tracking-[0.3em] uppercase opacity-70">
                {profile.eyebrow}
              </motion.p>
              <motion.h1
                {...fadeUp(0.1)}
                className="font-fraunces text-5xl font-semibold sm:text-7xl"
                style={{ lineHeight: 1.02, letterSpacing: "-0.02em" }}
              >
                Nutrition that fits <em className="font-normal">real life</em>
              </motion.h1>
              <motion.p {...fadeUp(0.2)} className="mt-6 max-w-lg text-base leading-relaxed sm:text-lg">
                {profile.description}
              </motion.p>
              <motion.div {...fadeUp(0.3)} className="mt-8 flex flex-wrap gap-3">
                <a href="mailto:contact@neevets.com" className={`${pill} bg-[#4A1342] text-[#FBF3E4]`}>
                  Get started
                </a>
                <a href="#approach" className={`${pill} bg-[#F6DE7A] text-[#4A1342]`}>
                  My approach
                </a>
              </motion.div>
            </div>
            <motion.div {...fadeUp(0.2)}>
              <Plate />
            </motion.div>
          </section>

          <div className="overflow-hidden border-y border-[#4A1342]/20 py-4" aria-hidden="true">
            <p className="flex items-center gap-6 font-fraunces text-3xl whitespace-nowrap italic opacity-60 sm:gap-10 sm:text-5xl">
              {bandWords.map((word, index) => (
                <span key={index} className="flex items-center gap-6 sm:gap-10">
                  {word}
                  <span className="h-2 w-2 rounded-full bg-current" />
                </span>
              ))}
            </p>
          </div>

          <section id="approach" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28" style={{ scrollMarginTop: "1rem" }}>
            <motion.h2
              {...revealOnScroll()}
              className="mx-auto mb-14 max-w-3xl text-center font-fraunces text-4xl font-semibold sm:text-6xl"
              style={{ lineHeight: 1.05 }}
            >
              Your plan starts with you
            </motion.h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {profile.highlights.map((highlight, index) => (
                <motion.article
                  key={highlight.title}
                  {...revealOnScroll()}
                  className="rounded-3xl border border-[#4A1342]/25 p-7 sm:p-9"
                >
                  <p className="mb-6 font-fraunces text-4xl italic opacity-50">0{index + 1}</p>
                  <h3 className="mb-3 font-fraunces text-2xl font-semibold sm:text-3xl">{highlight.title}</h3>
                  <p className="text-base leading-relaxed opacity-80">{highlight.text}</p>
                </motion.article>
              ))}
            </div>
          </section>

          <section className="bg-[#4A1342] px-4 py-20 text-[#FBF3E4] sm:px-6 sm:py-28">
            <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
              <motion.h2
                {...revealOnScroll()}
                className="font-fraunces text-4xl font-semibold sm:text-6xl"
                style={{ lineHeight: 1.05 }}
              >
                Habits over <em className="font-normal">diets</em>
              </motion.h2>
              <div className="space-y-4">
                {principles.map((principle) => (
                  <motion.p
                    key={principle}
                    {...revealOnScroll()}
                    className="rounded-2xl bg-[#FBF3E4]/10 px-6 py-5 font-fraunces text-xl sm:text-2xl"
                  >
                    {principle}
                  </motion.p>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-[#F6DE7A] px-4 py-20 sm:px-6 sm:py-28">
            <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_1.4fr]">
              <motion.h2
                {...revealOnScroll()}
                className="font-fraunces text-4xl font-semibold sm:text-5xl"
                style={{ lineHeight: 1.05 }}
              >
                Answers to common <em className="font-normal">questions</em>
              </motion.h2>
              <div className="divide-y divide-[#4A1342]/30 border-y border-[#4A1342]/30">
                {faqs.map((faq) => (
                  <details key={faq.question} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A1342] sm:text-lg [&::-webkit-details-marker]:hidden">
                      {faq.question}
                      <Plus className="h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
                    </summary>
                    <p className="mt-3 max-w-xl text-base leading-relaxed opacity-80">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-[#4A1342] px-4 pt-20 pb-4 text-center text-[#FBF3E4] sm:px-6 sm:pt-28">
            <motion.div {...revealOnScroll()}>
              <h2 className="mx-auto max-w-3xl font-fraunces text-4xl font-semibold sm:text-6xl" style={{ lineHeight: 1.05 }}>
                Ready to start <em className="font-normal">eating well?</em>
              </h2>
              <a href="mailto:contact@neevets.com" className={`${pill} mt-8 bg-[#F6DE7A] text-[#4A1342]`}>
                Get in touch
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>
            <ComeBack
              wrapperClassName="pt-16"
              className="rounded-full border border-[#FBF3E4]/40 bg-transparent text-[#FBF3E4] hover:bg-[#FBF3E4]/10 focus-visible:ring-[#F6DE7A] focus-visible:ring-offset-[#4A1342]"
            />
          </section>
        </main>

        <footer className="bg-[#4A1342] pb-8 text-center text-xs text-[#FBF3E4]/60">
          General nutrition guidance. It does not replace medical advice.
        </footer>
      </div>
    </>
  );
};

export default NutritionPage;
