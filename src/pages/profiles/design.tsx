import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { SEOHead } from "@/components/ui/seo-head";
import { ComeBack } from "@/components/layout/come-back";
import { Icon } from "@/components/ui/icon";
import { GeneratedCover } from "@/components/art/generated-cover";
import type { Profile } from "@/data/profiles";
import { fadeUp, revealOnScroll } from "@/lib/motion";
import { useScrollTop } from "@/lib/use-scroll-top";

const tags = ["Branding", "Layout", "Illustration", "Print", "Art direction"];

const collections = [
  { title: "Branding", seeds: [3, 9, 14] },
  { title: "Layout", seeds: [5, 11, 20] },
  { title: "Illustration", seeds: [7, 16, 23] },
];

const noteColors = ["#F7E98E", "#F4B6C2", "#B8D8F0", "#C9E4B5"];
const noteRotations = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];

const swatches = [
  { name: "Cinnamon", hex: "#9B5137" },
  { name: "Mustard", hex: "#E0D500" },
  { name: "Blueprint", hex: "#1F6FEB" },
  { name: "Ink", hex: "#111111" },
];

const tornEdge =
  "polygon(0 0, 100% 0, 100% 94%, 94% 100%, 86% 95%, 78% 100%, 70% 95%, 62% 100%, 54% 95%, 46% 100%, 38% 95%, 30% 100%, 22% 95%, 14% 100%, 6% 95%, 0 100%)";

const Tape = ({ className }: { className?: string }) => (
  <span
    className={`pointer-events-none absolute z-10 block h-6 w-20 bg-[#d8d2bf]/85 shadow-sm ${className ?? ""}`}
    style={{ clipPath: "polygon(3% 0, 97% 4%, 100% 50%, 96% 100%, 4% 96%, 0 50%)" }}
    aria-hidden="true"
  />
);

const PaperClip = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 30 80" className={`pointer-events-none absolute z-10 h-16 w-auto ${className ?? ""}`} aria-hidden="true">
    <path
      d="M8 22 L8 60 A7 7 0 0 0 22 60 L22 14 A5 5 0 0 0 12 14 L12 56"
      fill="none"
      stroke="#8a8f98"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

const Polaroid = ({ seed, className }: { seed: number; className: string }) => (
  <div
    className={`absolute w-[58%] bg-white p-2 pb-7 shadow-[0_6px_18px_rgba(17,17,17,0.18)] transition-transform duration-500 ease-out ${className}`}
  >
    <div className="aspect-square overflow-hidden">
      <GeneratedCover seed={seed} />
    </div>
  </div>
);

const BrushButton = ({ href, children }: { href: string; children: string }) => (
  <a
    href={href}
    className="group relative inline-flex items-center justify-center px-10 py-4 text-sm font-bold tracking-wider text-[#111] uppercase focus-visible:outline-none"
  >
    <svg
      viewBox="0 0 240 70"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full transition-transform duration-300 group-hover:-rotate-1 group-hover:scale-105 group-focus-visible:scale-105"
      aria-hidden="true"
    >
      <path d="M4 16 C 60 4, 180 10, 236 8 L 231 26 L 239 42 C 170 54, 70 46, 6 60 L 13 38 Z" fill="#E0D500" />
    </svg>
    <span className="relative">{children}</span>
  </a>
);

const DesignPage = ({ profile }: { profile: Profile }) => {
  useScrollTop(profile.slug);

  return (
    <>
      <SEOHead
        title={`Neevets: ${profile.title}`}
        description={profile.seoDescription}
        path={`/${profile.slug}`}
      />
      <div data-custom-type className="paper-board paper-grain relative min-h-screen overflow-hidden font-dev text-[#111]">
        <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <p className="flex items-center gap-3 text-base">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111] font-caveat text-xl text-[#ece9df]" aria-hidden="true">
              N
            </span>
            Neevets
          </p>
          <nav aria-label="Page sections" className="hidden gap-8 text-base md:flex">
            <a href="#work" className="hover:underline">Work</a>
            <a href="#process" className="hover:underline">Process</a>
            <a href="#palette" className="hover:underline">Palette</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="https://x.com/neevetsio" target="_blank" rel="noopener noreferrer" aria-label="Neevets on X" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111] text-[#ece9df] hover:bg-[#333]">
              <Icon name="X" className="h-4 w-4" />
            </a>
            <a
              href="mailto:contact@neevets.com"
              className="inline-flex items-center gap-2 rounded-xl border border-[#111] px-4 py-2 text-sm whitespace-nowrap hover:bg-[#111] hover:text-[#ece9df]"
              aria-label="Send an email to contact@neevets.com"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Contact me</span>
            </a>
          </div>
        </header>

        <main className="relative z-10">
          <section className="mx-auto grid max-w-6xl gap-10 px-4 pt-10 pb-16 sm:px-6 lg:grid-cols-[minmax(0,300px)_1fr] lg:gap-16 lg:pt-16">
            <motion.div {...fadeUp(0.2)} className="order-2 lg:order-1">
              <p className="text-base leading-relaxed sm:text-lg">{profile.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Categories">
                {tags.map((tag) => (
                  <li key={tag} className="rounded-lg bg-[#111] px-3 py-1.5 text-sm text-[#ece9df]">
                    {tag}
                  </li>
                ))}
              </ul>
            </motion.div>

            <div className="order-1 text-center lg:order-2">
              <motion.p {...fadeUp(0)} className="mb-5 inline-block rounded bg-[#111]/5 px-2 py-1 text-sm text-[#111]/60">
                {profile.eyebrow}
              </motion.p>
              <motion.h1
                {...fadeUp(0.1)}
                className="text-5xl font-bold sm:text-7xl lg:text-8xl"
                style={{ lineHeight: 0.95, letterSpacing: "-0.05em" }}
              >
                Visual identities built like{" "}
                <span className="relative inline-block font-caveat font-bold">
                  <span className="absolute inset-x-0 bottom-1 -z-10 h-[0.35em] -rotate-1 bg-[#E8DD3A]" aria-hidden="true" />
                  collages
                </span>
              </motion.h1>
              <motion.p {...fadeUp(0.3)} className="mx-auto mt-6 max-w-md text-base text-[#111]/75 sm:text-lg">
                For me, collage is not a decorative technique, it is part of the design process.
              </motion.p>
              <motion.div {...fadeUp(0.4)} className="mt-8">
                <BrushButton href="#work">View work</BrushButton>
              </motion.div>
            </div>
          </section>

          <section id="work" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28" style={{ scrollMarginTop: "1rem" }}>
            <div className="grid gap-14 sm:grid-cols-2 lg:grid-cols-3">
              {collections.map((collection, index) => (
                <motion.article key={collection.title} {...revealOnScroll(index * 0.05)} className="group text-center">
                  <div className="relative mx-auto h-64 w-full max-w-xs">
                    <Polaroid seed={collection.seeds[0]} className="top-4 left-0 -rotate-[9deg] group-hover:-translate-x-3 group-hover:-rotate-[13deg]" />
                    <Polaroid seed={collection.seeds[1]} className="top-3 right-0 rotate-[8deg] group-hover:translate-x-3 group-hover:rotate-[12deg]" />
                    <Polaroid seed={collection.seeds[2]} className="top-0 left-[21%] z-[1] group-hover:-translate-y-2" />
                    <Tape className="top-[-6px] left-[34%] z-[2] -rotate-3" />
                    {index === 0 && <PaperClip className="top-[-14px] left-[26%] z-[3]" />}
                    <span className="absolute top-0 right-3 z-[3] flex h-8 w-8 items-center justify-center rounded-full bg-[#1F6FEB] text-sm font-semibold text-white">
                      0{index + 1}
                    </span>
                  </div>
                  <h2 className="mt-4 text-xl font-semibold">{collection.title}</h2>
                </motion.article>
              ))}
            </div>
          </section>

          <section id="process" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28" style={{ scrollMarginTop: "1rem" }}>
            <motion.h2 {...revealOnScroll()} className="mb-12 text-center font-caveat text-5xl font-bold sm:text-6xl">
              How a project comes together
            </motion.h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {profile.highlights.map((highlight, index) => (
                <motion.article
                  key={highlight.title}
                  {...revealOnScroll()}
                  className={`relative px-6 pt-10 pb-12 shadow-[0_6px_16px_rgba(17,17,17,0.15)] ${noteRotations[index % noteRotations.length]}`}
                  style={{ backgroundColor: noteColors[index % noteColors.length], clipPath: tornEdge }}
                >
                  <p className="mb-2 font-caveat text-3xl">0{index + 1}</p>
                  <h3 className="mb-2 text-xl font-bold">{highlight.title}</h3>
                  <p className="text-sm leading-relaxed text-[#111]/80">{highlight.text}</p>
                </motion.article>
              ))}
            </div>
          </section>

          <section id="palette" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28" style={{ scrollMarginTop: "1rem" }}>
            <div className="flex flex-wrap items-start justify-center gap-8 sm:gap-12">
              {swatches.map((swatch, index) => (
                <motion.figure
                  key={swatch.hex}
                  {...revealOnScroll()}
                  className={`relative w-36 bg-white p-2 pb-4 shadow-[0_6px_16px_rgba(17,17,17,0.18)] ${index % 2 === 0 ? "-rotate-3" : "rotate-2"}`}
                >
                  <Tape className="top-[-12px] left-1/2 -translate-x-1/2" />
                  <div className="h-28" style={{ backgroundColor: swatch.hex }} />
                  <figcaption className="mt-3 text-center">
                    <span className="block font-caveat text-2xl leading-none">{swatch.name}</span>
                    <span className="block text-xs text-[#111]/60">{swatch.hex}</span>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-3xl px-4 pb-8 text-center sm:px-6">
            <motion.div {...revealOnScroll()}>
              <h2 className="font-caveat text-5xl font-bold sm:text-7xl">Let us make something</h2>
              <p className="mx-auto mt-4 max-w-md text-base text-[#111]/75 sm:text-lg">
                Tell me about your project and we will start collecting fragments.
              </p>
              <div className="mt-8">
                <BrushButton href="mailto:contact@neevets.com">Get in touch</BrushButton>
              </div>
            </motion.div>
          </section>

          <ComeBack
            className="rounded-xl border border-[#111] bg-transparent text-[#111] hover:bg-[#111] hover:text-[#ece9df] focus-visible:ring-[#111] focus-visible:ring-offset-[#ece9df]"
          />
        </main>

        <footer className="relative z-10 mx-auto flex max-w-6xl items-center justify-between border-t border-[#111]/40 px-4 py-5 text-sm sm:px-6">
          <p>Neevets Design</p>
          <a href="#top" className="hover:underline" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
            Back to top
          </a>
        </footer>
      </div>
    </>
  );
};

export default DesignPage;
