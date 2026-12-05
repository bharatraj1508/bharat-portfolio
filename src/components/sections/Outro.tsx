import { motion } from "framer-motion";
import { socials } from "../../data/profile";
import { ease } from "../../lib/motion";
import { Reveal } from "../Reveal";

export function Outro() {
  return (
    <footer className="px-[clamp(20px,5vw,64px)] pb-14 pt-[clamp(96px,12vw,160px)] text-center">
      <Reveal className="font-display text-[clamp(36px,6vw,80px)] leading-none tracking-[-0.035em]">Hope you like my website!</Reveal>
      <Reveal delay={0.1} className="mt-[18px] font-display text-[clamp(20px,2.6vw,32px)] italic text-muted">
        If not, blame my internet provider.
      </Reveal>
      <div className="mt-7 font-display text-[clamp(64px,13vw,180px)] font-extrabold leading-[0.9] tracking-[-0.05em] text-accent" aria-label="Good bye.">
        {"Good bye.".split("").map((ch, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            className="inline-block whitespace-pre"
            initial={{ opacity: 0, y: -60, rotate: -12 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, ease, delay: i * 0.05 }}
          >
            {ch}
          </motion.span>
        ))}
      </div>
      <div className="mt-9 flex flex-wrap justify-center gap-7 font-semibold">
        {socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="underline-grow pb-1">{s.label}</a>
        ))}
      </div>
      <p className="mt-10 text-[13px] text-muted">© {new Date().getFullYear()} Bharat Raj Verma · Set in Fraunces and Inter</p>
    </footer>
  );
}
