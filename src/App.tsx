import { MotionConfig } from "framer-motion";
import { Nav } from "./components/sections/Nav";
import { Hero } from "./components/sections/Hero";
import { Marquee } from "./components/sections/Marquee";
import { Foreword } from "./components/sections/Foreword";
import { Chapters } from "./components/sections/Chapters";
import { CaseFiles } from "./components/sections/CaseFiles";
import { Letter } from "./components/sections/Letter";
import { Outro } from "./components/sections/Outro";

export default function App() {
  return (
    // reducedMotion="user": with the OS setting on, transforms are skipped and only fades remain
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Foreword />
        <Chapters />
        <CaseFiles />
        <Letter />
      </main>
      <Outro />
    </MotionConfig>
  );
}
