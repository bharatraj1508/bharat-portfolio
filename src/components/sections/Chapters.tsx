import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { journey } from "../../data/journey";
import { ease } from "../../lib/motion";
import { Reveal } from "../Reveal";

const tilts = [-3, 2, -1.5, 3];

export function Chapters() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.7"] });
  const spine = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="journey" className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)] pt-[clamp(88px,11vw,144px)]">
      <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.16em] text-accent">The story</p>
      <Reveal>
        <h2 className="mb-[clamp(40px,6vw,72px)] font-display text-[clamp(52px,9vw,120px)] font-extrabold leading-[0.9] tracking-[-0.045em]">
          In chapters.
        </h2>
      </Reveal>

      <div ref={ref} className="relative">
        <motion.div className="absolute bottom-0 left-0 top-0 hidden w-[2px] origin-top bg-accent/60 md:block" style={{ scaleY: spine }} />
        {journey.map((c, i) => (
          <article key={c.when} className="flex flex-wrap gap-[clamp(20px,5vw,72px)] border-t border-ink/25 py-[clamp(32px,5vw,56px)] md:pl-8">
            <div className="min-w-[200px] flex-[0_1_300px]">
              <div className="md:sticky md:top-24">
                <div className="text-[13px] font-semibold uppercase tracking-[0.14em] text-muted">
                  Chapter {String(i + 1).padStart(2, "0")}
                </div>
                <div className="mt-2.5 font-display text-[clamp(36px,4.6vw,58px)] italic leading-none text-accent">{c.when}</div>
              </div>
            </div>

            <Reveal className="min-w-0 flex-[1_1_480px]">
              <h3 className="mb-1.5 font-display text-[clamp(28px,3.4vw,42px)] font-semibold leading-[1.05] tracking-[-0.02em]">{c.role}</h3>
              <div className="mb-[18px] text-[15px] font-semibold uppercase tracking-[0.06em] text-muted">{c.place}</div>
              {c.text && <p className="mb-3.5 text-lg leading-[1.7] text-body">{c.text}</p>}
              {c.bullets && (
                <ul className="flex flex-col gap-2.5">
                  {c.bullets.map((b) => (
                    <li key={b} className="flex gap-3.5 text-[17px] leading-[1.6] text-body">
                      <span className="font-display text-accent" aria-hidden="true">✦</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {c.images && (
                <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-[repeat(auto-fit,minmax(140px,1fr))]">
                  {c.images.map((src, k) => (
                    <motion.div
                      key={src}
                      className="relative bg-white p-2 pb-[26px] shadow-[0_10px_24px_rgba(22,20,15,0.16)]"
                      initial={{ opacity: 0, y: -60, rotate: -12 }}
                      whileInView={{ opacity: 1, y: 0, rotate: tilts[k % tilts.length] }}
                      whileHover={{ rotate: 0, scale: 1.06, zIndex: 2 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.8, ease, delay: k * 0.08 }}
                    >
                      <img src={src} alt={`${c.role}, photo ${k + 1}`} loading="lazy" className="block aspect-square w-full object-cover" />
                    </motion.div>
                  ))}
                </div>
              )}
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  );
}
