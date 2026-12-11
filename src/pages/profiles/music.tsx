import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { SEOHead } from "@/components/ui/seo-head";
import { ComeBack } from "@/components/layout/come-back";
import { Icon } from "@/components/ui/icon";
import { GeneratedCover } from "@/components/art/generated-cover";
import type { Profile } from "@/data/profiles";
import { fadeUp, revealOnScroll } from "@/lib/motion";
import { useScrollTop } from "@/lib/use-scroll-top";

const extraServices = [
  { title: "Recording", text: "Capturing performances with a clean signal and a good feel." },
  { title: "Mastering", text: "The final polish so the track holds up on every system." },
];

const tagsByTitle: Record<string, string[]> = {
  "Beats and composition": ["Production", "Songwriting"],
  "Sound design": ["Production"],
  Arrangement: ["Production", "Mixing"],
  Mixing: ["Mixing", "Mastering"],
  Recording: ["Recording"],
  Mastering: ["Mastering"],
};

const wallTiles = Array.from({ length: 36 }, (_, index) => index + 20);

const MusicPage = ({ profile }: { profile: Profile }) => {
  useScrollTop(profile.slug);

  const services = [...profile.highlights, ...extraServices];

  return (
    <>
      <SEOHead
        title={`Neevets: ${profile.title}`}
        description={profile.seoDescription}
        path={`/${profile.slug}`}
      />
      <div data-custom-type className="min-h-screen bg-[#F5F5F5] font-helvetica text-[#111]">
        <header className="border-b border-[#111]/15">
          <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 py-4 sm:px-6">
            <nav aria-label="Page sections" className="flex gap-4 text-xs font-bold sm:gap-6">
              <a href="#work" className="hover:opacity-60">Work</a>
              <a href="#wall" className="hover:opacity-60">Wall</a>
              <a href="#contact" className="hover:opacity-60">Contact</a>
            </nav>
            <p className="text-sm font-bold tracking-wide uppercase sm:text-base">Neevets</p>
            <div className="flex items-center justify-end gap-4">
              <a href="https://x.com/neevetsio" target="_blank" rel="noopener noreferrer" aria-label="Neevets on X" className="h-4 w-4 hover:opacity-60">
                <Icon name="X" className="h-4 w-4" />
              </a>
              <a href="mailto:contact@neevets.com" aria-label="Send an email to contact@neevets.com" className="hover:opacity-60">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </header>

        <main>
          <section className="mx-auto max-w-3xl px-4 pt-16 pb-14 text-center sm:px-6 sm:pt-24 sm:pb-20">
            <motion.h1 {...fadeUp(0)} className="text-3xl font-normal sm:text-5xl" style={{ lineHeight: 1.15 }}>
              Neevets is a <strong className="font-bold">music producer</strong>.
            </motion.h1>
            <motion.p {...fadeUp(0.15)} className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#111]/70 sm:text-lg">
              {profile.description}
            </motion.p>
          </section>

          <section id="work" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28" style={{ scrollMarginTop: "1rem" }}>
            <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <motion.article key={service.title} {...revealOnScroll()}>
                  <div className="aspect-square overflow-hidden bg-[#e4e4e4]">
                    <GeneratedCover seed={index + 1} />
                  </div>
                  <p className="mt-3 text-[11px] text-[#111]/60">0{index + 1}</p>
                  <h2 className="mt-1 text-lg font-bold sm:text-xl">{service.title}</h2>
                  <p className="mt-1 text-sm leading-snug text-[#111]/70">{service.text}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#111]/25 pt-3">
                    {(tagsByTitle[service.title] ?? []).map((tag) => (
                      <span key={tag} className="bg-[#C8B9F0] px-1.5 py-0.5 text-[10px] font-bold text-[#4a3a8a]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          <section id="wall" aria-label="Cover art wall" style={{ scrollMarginTop: "1rem" }}>
            <div className="grid grid-cols-4 sm:grid-cols-6">
              {wallTiles.map((seed) => (
                <div key={seed} className="aspect-square overflow-hidden">
                  <GeneratedCover seed={seed} />
                </div>
              ))}
            </div>
          </section>

          <section id="contact" className="px-4 py-24 text-center sm:px-6 sm:py-32" style={{ scrollMarginTop: "1rem" }}>
            <motion.div {...revealOnScroll()}>
              <p className="mb-4 text-base text-[#111]/70 sm:text-lg">Feel free to say hi via</p>
              <a
                href="mailto:contact@neevets.com"
                className="inline-block break-all text-2xl font-bold underline-offset-8 hover:underline sm:text-5xl"
              >
                contact@neevets.com
              </a>
            </motion.div>
          </section>

          <ComeBack
            wrapperClassName="pt-0"
            className="rounded-none border-b border-[#111] bg-transparent px-1 py-1 text-[#111] hover:opacity-60 focus-visible:ring-[#111] focus-visible:ring-offset-[#F5F5F5]"
          />
        </main>

        <footer className="pb-8 text-center text-[11px] text-[#111]/50">
          Artwork shown is generated placeholder art.
        </footer>
      </div>
    </>
  );
};

export default MusicPage;
