import { profile } from "../../data/profile";
import { Reveal } from "../Reveal";

const line =
  "min-w-0 border-0 border-b-2 border-ink bg-transparent px-0.5 py-1 font-[inherit] text-[length:inherit] italic placeholder:text-muted/70 focus:border-accent focus:outline-none";

export function Letter() {
  return (
    <section id="hello" className="mx-auto max-w-[1000px] px-[clamp(20px,5vw,64px)] pt-[clamp(88px,11vw,144px)]">
      <Reveal className="mb-[clamp(36px,5vw,56px)] text-center">
        <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.16em] text-accent">Letters to the editor</p>
        <h2 className="font-display text-[clamp(48px,8vw,104px)] font-extrabold leading-[0.92] tracking-[-0.045em]">
          Impressed?
          <br />
          <span className="font-normal italic">Let's talk then.</span>
        </h2>
      </Reveal>
      <Reveal>
        <form
          action={profile.formAction}
          method="POST"
          className="rounded-3xl border border-ink/20 bg-cream p-[clamp(24px,5vw,56px)] font-display text-[clamp(20px,2.4vw,28px)] leading-[2.1] shadow-[0_30px_60px_rgba(22,20,15,0.08)]"
        >
          <p className="mb-2">Dear Bharat,</p>
          <div className="flex flex-wrap items-baseline gap-2">
            <label htmlFor="name">my name is</label>
            <input id="name" name="name" type="text" required autoComplete="name" placeholder="how should I call you?" className={`${line} min-h-[44px] flex-[1_1_220px]`} />
            <label htmlFor="email">and you can reach me at</label>
            <input id="email" name="email" type="email" required autoComplete="email" placeholder="your email" className={`${line} min-h-[44px] flex-[1_1_220px]`} />
          </div>
          <label htmlFor="message" className="mt-3.5 block">I wanted to ask —</label>
          <textarea id="message" name="message" rows={3} required placeholder="type something.. :)" className={`${line} block w-full resize-y leading-[1.5]`} />
          <div className="mt-7 flex flex-wrap items-center justify-between gap-[18px]">
            <span className="italic">Yours sincerely, a future collaborator</span>
            <button type="submit" className="min-h-[52px] rounded-full bg-accent px-[30px] font-sans text-base font-semibold text-cream transition-transform hover:-translate-y-0.5">
              Send the letter →
            </button>
          </div>
        </form>
      </Reveal>
    </section>
  );
}
