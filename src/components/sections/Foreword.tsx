import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { highlights, profile, skills, socials } from "../../data/profile";
import { Reveal } from "../Reveal";

const headline = [
  { t: "Backend to browser," },
  { t: "with language models in the loop", em: true },
  { t: "— and a team to ship it with." },
];

function Word({ word, range, progress, em }: { word: string; range: [number, number]; progress: MotionValue<number>; em?: boolean }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className={em ? "italic text-accent" : undefined}>
      {word}{" "}
    </motion.span>
  );
}

export function Foreword() {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.4"] });
  const words = headline.flatMap((part) => part.t.split(" ").map((w) => ({ w, em: part.em })));

  return (
    <section id="about" className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)] pt-[clamp(80px,10vw,136px)]">
      <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.16em] text-accent">Foreword</p>
      <h2 ref={ref} className="mb-12 max-w-[1040px] font-display text-[clamp(34px,5vw,64px)] font-normal leading-[1.08] tracking-[-0.03em]">
        {words.map(({ w, em }, i) => (
          <Word key={i} word={w} em={em} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </h2>

      <div className="flex flex-wrap gap-[clamp(32px,5vw,72px)]">
        <Reveal className="min-w-0 flex-[1_1_420px]">
          <p className="mb-8 text-[clamp(17px,1.5vw,19px)] leading-[1.75] text-body">
            <span className="float-left pr-2.5 pt-1.5 font-display text-[84px] leading-[0.8] text-accent">{profile.bio[0]}</span>
            {profile.bio.slice(1)}
          </p>
          <div className="flex flex-wrap gap-3">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-ink px-5 py-3 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper">
                {s.label} ↗
              </a>
            ))}
          </div>
        </Reveal>
        <div className="min-w-0 flex-[1_1_360px] border-t-2 border-ink">
          {highlights.map((h, i) => (
            <Reveal key={h.value} delay={i * 0.1} className="flex items-baseline gap-5 border-b border-ink/20 py-[22px]">
              <span className="font-display text-[22px] italic text-accent">0{i + 1}</span>
              <div>
                <div className="font-display text-[28px] font-semibold">{h.value}</div>
                <div className="mt-1 text-[15px] text-muted">{h.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-[clamp(56px,7vw,88px)] grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-[clamp(24px,4vw,48px)]">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.1}>
            <div className="mb-3 border-b-2 border-ink pb-2.5 font-display text-[26px] italic">{g.group}</div>
            {g.items.map((t) => (
              <div key={t} className="flex justify-between border-b border-dotted border-ink/35 py-2 text-base">
                <span>{t}</span>
                <span className="text-accent" aria-hidden="true">✦</span>
              </div>
            ))}
          </Reveal>
        ))}
      </div>

      <Reveal as="figure" className="mt-[clamp(56px,7vw,88px)]">
        <div className="overflow-x-auto rounded-2xl border border-ink/15 bg-white p-[clamp(14px,2vw,24px)]">
          <img src={profile.githubGraph} alt="GitHub contribution graph" loading="lazy" className="block w-full min-w-[620px]" />
        </div>
        <figcaption className="mt-3.5 font-display text-lg italic text-muted">
          Fig. 1 — {profile.contributions} contributions in the last year, on GitHub.
        </figcaption>
      </Reveal>
    </section>
  );
}
