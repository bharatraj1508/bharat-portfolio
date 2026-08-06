import { motion } from "framer-motion";
import githubContributions from "../../assets/about/github-contributions.png";

const bio =
  "I'm a Senior Full Stack Developer specializing in building scalable web applications and AI-powered software. My experience spans backend architecture, frontend development, and integrating large language models into production systems to build products that automate workflows and deliver real business value.";

const highlights = [
  { value: "Full-Stack", label: "Frontend → backend → infra" },
  { value: "AI-Powered", label: "LLMs in production systems" },
  { value: "Team Lead", label: "Senior Full Stack @ Evolvan" },
];

const rows = [
  ["React", "Next.js", "TypeScript", "Redux", "TailwindCSS", "React Query"],
  ["Node.js", "Express", "Python", "FastAPI", "MongoDB", "PostgreSQL"],
  ["Docker", "AWS", "Vercel", "Render", "LangChain", "Stripe"],
];

const socials = [
  { label: "GitHub", href: "https://github.com/bharatraj1508" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/bharat-raj-verma/" },
  { label: "Website", href: "https://bharatrajverma.dev" },
];

const Chip = ({ children }: { children: string }) => (
  <span className="whitespace-nowrap rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 shadow-sm dark:border-white/[0.12] dark:bg-neutral-900 dark:text-neutral-200">
    {children}
  </span>
);

const MarqueeRow = ({
  items,
  reverse = false,
  duration = 24,
}: {
  items: string[];
  reverse?: boolean;
  duration?: number;
}) => (
  <div className="flex overflow-hidden">
    <motion.div
      className="flex shrink-0 gap-3 pr-3"
      animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
    >
      {[...items, ...items].map((t, i) => (
        <Chip key={`${t}-${i}`}>{t}</Chip>
      ))}
    </motion.div>
  </div>
);

const about = () => {
  return (
    <section className="relative w-full overflow-hidden dark:bg-black dark:bg-dot-white/[0.2] bg-dot-black/[0.2]">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center dark:bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          {/* Left: bio + highlights */}
          <div>
            <h2 className="text-3xl font-bold text-black dark:text-white md:text-5xl">
              About Me
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 md:text-base">
              {bio}
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {highlights.map((h) => (
                <div
                  key={h.value}
                  className="rounded-xl border border-neutral-200 bg-white/60 p-4 dark:border-white/[0.12] dark:bg-neutral-950/60"
                >
                  <div className="text-base font-bold text-emerald-600 dark:text-emerald-400">
                    {h.value}
                  </div>
                  <div className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                    {h.label}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-neutral-300 px-4 py-1.5 text-sm font-medium text-neutral-700 transition-colors hover:border-emerald-500 hover:text-emerald-600 dark:border-white/[0.15] dark:text-neutral-200 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right: tech marquee */}
          <div className="relative">
            <div className="flex flex-col gap-4 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
              <MarqueeRow items={rows[0]} duration={26} />
              <MarqueeRow items={rows[1]} reverse duration={30} />
              <MarqueeRow items={rows[2]} duration={22} />
            </div>
          </div>
        </div>

        {/* Contributions strip */}
        <div className="mt-14 rounded-2xl border border-neutral-200 bg-white/60 p-6 dark:border-white/[0.12] dark:bg-neutral-950/60">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-500">
              GitHub activity
            </span>
            <span className="text-xs text-neutral-500 dark:text-neutral-400">
              509 contributions in the last year
            </span>
          </div>
          <img
            src={githubContributions}
            alt="GitHub contributions"
            className="w-full rounded-lg"
            draggable={false}
          />
        </div>
      </div>
    </section>
  );
};

export default about;
