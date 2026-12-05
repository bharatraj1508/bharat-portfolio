import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { profile } from "../../data/profile";
import { projects } from "../../data/projects";
import { ease } from "../../lib/motion";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease, delay },
});

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <header id="top" ref={ref} className="relative flex flex-wrap items-end gap-[clamp(32px,5vw,64px)] px-[clamp(20px,5vw,64px)] pb-[clamp(64px,9vw,112px)] pt-[clamp(40px,7vw,88px)]">
      <div className="min-w-0 flex-[1_1_560px]">
        <motion.p {...fade(0)} className="mb-6 text-[13px] font-semibold uppercase tracking-[0.16em] text-accent">
          Software developer · Est. {profile.since} · Issue no. {String(projects.length).padStart(2, "0")}
        </motion.p>
        <h1 className="m-0 font-display text-[clamp(68px,13vw,184px)] font-extrabold leading-[0.9] tracking-[-0.05em]">
          <span className="block overflow-hidden">
            <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, ease }}>
              Bharat Raj
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span className="block font-normal italic" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: 0.12 }}>
              Verma<span className="text-accent">.</span>
            </motion.span>
          </span>
        </h1>
        <motion.p {...fade(0.5)} className="mt-9 max-w-[540px] font-display text-[clamp(22px,2.4vw,30px)] italic leading-[1.3]">
          {profile.tagline} {profile.role}
        </motion.p>
        <motion.div {...fade(0.65)} className="mt-8 flex flex-wrap gap-3.5">
          <a href="#work" className="rounded-full bg-accent px-[26px] py-4 font-semibold text-cream transition-transform hover:-translate-y-0.5">
            Read the case files
          </a>
          <a href="#journey" className="rounded-full border border-ink px-[26px] py-4 font-semibold transition-colors hover:bg-ink hover:text-paper">
            The story so far
          </a>
        </motion.div>
      </div>

      <div className="relative mx-auto min-w-[240px] flex-[0_1_380px]">
        <motion.div
          className="overflow-hidden rounded-[999px_999px_18px_18px]"
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 1.4, ease: [0.7, 0, 0.2, 1], delay: 0.3 }}
        >
          <motion.img
            src={profile.photo}
            alt="Bharat Raj Verma"
            className="block aspect-[4/5] w-full object-cover"
            style={{ y: photoY }}
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease, delay: 0.3 }}
          />
        </motion.div>
        <motion.div
          className="absolute -left-[70px] bottom-5 hidden h-[170px] w-[170px] md:block"
          animate={{ rotate: 360 }}
          transition={{ duration: 18, ease: "linear", repeat: Infinity }}
        >
          <svg viewBox="0 0 170 170" width="170" height="170" role="img" aria-label="Full stack, AI, team lead">
            <circle cx="85" cy="85" r="84" fill="#C8431F" />
            <defs>
              <path id="badge-circle" d="M85,85 m-62,0 a62,62 0 1,1 124,0 a62,62 0 1,1 -124,0" />
            </defs>
            <text fontFamily="Inter" fontSize="13" fontWeight="600" letterSpacing="3.4" fill="#F3EEE4">
              <textPath href="#badge-circle">FULL STACK · AI · TEAM LEAD · </textPath>
            </text>
          </svg>
        </motion.div>
      </div>
    </header>
  );
}
