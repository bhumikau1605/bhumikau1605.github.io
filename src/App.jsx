import { useEffect, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { Routes, Route, useNavigationType } from "react-router-dom";
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  Code2,
  Mail,
  Heart,
} from "lucide-react";
import { BriefcaseBusiness } from "lucide-react";
import HeroPortrait from "./components/HeroPortrait";
import ProjectCarousel from "./components/ProjectCarousel";
import ProjectDetails from "./components/ProjectDetails";
import { useKonami } from "./hooks/useKonami";
import { MagneticButton } from "./components/MagneticButton";
import { launchConfetti } from "./utils/confetti";
import { ResumeDownload } from "./components/ResumeDownload";
import { TechMarquee } from "./components/TechMarquee";
import { DragSticker } from "./components/DragSticker";
import { PageWipeProvider } from "./components/PageWipe";
import { CopyEmail } from "./components/CopyEmail";
import { CursorTrail } from "./components/CursorTrail";
import { Dock } from "./components/Dock";
import { DoodlePad } from "./components/DoodlePad";
import { MoreBuilds } from "./components/MoreBuilds";
import { QuickFacts } from "./components/QuickFacts";
import { ScrollReveal } from "./components/ScrollReveal";

function HomePage() {
  const [easterEgg, setEasterEgg] = useState(false);
  const navigationType = useNavigationType();

  useKonami(() => setEasterEgg(true));

  useEffect(() => {
    document.title = "Bhumika — Creative Web Developer Portfolio";
  }, []);

  // Arriving from a project page via "/#projects" needs a manual jump:
  // React Router changes the URL but doesn't scroll to the section.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    else if (navigationType === "PUSH") window.scrollTo({ top: 0, behavior: "instant" });
    // Only on arrival; in-page links keep their smooth scroll.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogoClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    launchConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
  };

  return (
      <main className="min-h-screen overflow-hidden bg-[#F8F1E5] text-[#171717]">
      {easterEgg && (
        <section
          className="fixed inset-0 z-50 bg-[#171717] text-[#F8F1E5] flex flex-col items-center justify-center p-8"
          onClick={(e) => e.stopPropagation()}
        >
          <h1 className="text-6xl font-black mb-4 tracking-tighter">
            🎉 SECRET LEVEL UNLOCKED 🎉
          </h1>
          <p className="text-xl mb-8 text-[#E5FF4F]">
            You found the debug room ♡
          </p>
          <MagneticButton
            as="button"
            className="rounded-full border-2 border-[#F8F1E5] bg-[#F8F1E5] px-8 py-4 text-[#171717] font-bold text-sm uppercase tracking-wider transition hover:bg-[#FF702E] hover:text-[#171717]"
            onClick={() => setEasterEgg(false)}
          >
            Back to reality
          </MagneticButton>
        </section>
      )}

      <nav className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8 sm:py-6 lg:px-12">
        <a
          href="#home"
          onClick={handleLogoClick}
          className="group inline-flex items-center gap-2 text-2xl font-black tracking-tight"
          aria-label="Bhumika home"
        >
          Bhumika
          <motion.span
            aria-hidden="true"
            animate={{ rotate: [0, 12, -12, 0], scale: [1, 1.12, 1] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="text-[#FF702E]"
          >
            ♡
          </motion.span>
        </a>

        <div className="hidden items-center gap-7 font-mono text-xs font-bold uppercase tracking-wider md:flex lg:gap-9">
          <a href="#home" className="transition-colors hover:text-[#FF702E]">
            home <span className="text-[#FF702E]">↗</span>
          </a>
          <a href="#about" className="transition-colors hover:text-[#FF702E]">
            about
          </a>
          <a href="#projects" className="transition-colors hover:text-[#FF702E]">
            my work
          </a>
          <a href="#contact" className="transition-colors hover:text-[#FF702E]">
            say hello
          </a>
        </div>

        <MagneticButton
          as="a"
          href="#contact"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#171717] px-4 py-3 text-xs font-bold text-[#F8F1E5] shadow-[4px_4px_0px_#B99AFF] transition duration-200 hover:-translate-y-1 hover:bg-[#FF702E] hover:text-[#171717] sm:px-5 sm:text-sm"
          onClick={(e) => {
            e.stopPropagation();
            const rect = e.currentTarget.getBoundingClientRect();
            launchConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
          }}
        >
          Let’s connect <ArrowUpRight size={16} />
        </MagneticButton>
      </nav>

      <section
        id="home"
        className="relative mx-auto grid min-h-[82vh] w-full max-w-7xl items-center gap-8 px-5 pb-16 pt-10 sm:px-8 md:grid-cols-2 md:gap-6 md:pb-16 md:pt-2 lg:px-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 top-24 h-28 w-28 -rotate-12 bg-[#E5FF4F] sm:-left-14 sm:h-32 sm:w-32"
        />
        <motion.div
          aria-hidden="true"
          animate={{ rotate: [0, 8, -6, 0], y: [0, -8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute right-[8%] top-12 text-5xl text-[#B99AFF] sm:right-[12%] sm:text-6xl"
        >
          ✳
        </motion.div>
        <DragSticker className="absolute bottom-14 left-[43%] z-20 hidden lg:block">
          <div className="rotate-6 border-2 border-[#171717] bg-[#E5FF4F] px-4 py-2 font-black shadow-[4px_4px_0px_#171717]">
            GOOD IDEAS ONLY ✳
          </div>
        </DragSticker>

        <motion.div
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 mx-auto w-full max-w-xl"
        >
          <p className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF702E] sm:text-xs">
            <span>Web developer</span>
            <span aria-hidden="true" className="text-[#171717]">✳</span>
            <span>Creative thinker</span>
            <span aria-hidden="true" className="text-[#171717]">✳</span>
            <span>Big dreamer</span>
          </p>

          <h1 className="text-5xl font-black leading-[0.98] tracking-[-0.065em] text-[#171717] sm:text-6xl lg:text-7xl">
            Hi, I’m
            <br />
            <span className="relative inline-block py-1 font-['Kalam'] font-bold italic tracking-[-0.06em] text-[#FF702E]">
              Bhumika.
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="absolute -bottom-1 left-1 right-0 -z-10 h-3 origin-left -rotate-2 bg-[#E5FF4F]"
              />
            </span>
            <br />
            I build things
            <br />
            <span className="relative inline-block">
              that stand out.
              <span
                aria-hidden="true"
                className="absolute bottom-1 left-0 -z-10 h-3 w-full -rotate-2 bg-[#E5FF4F]"
              />
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-7 text-[#514A43] sm:text-lg">
            I’m a Computer Science student at BMS College of Engineering who
            loves turning ideas into colorful, interactive and meaningful web experiences. Here to experiment,
            create, and make the internet a little more exciting.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-4">
            <MagneticButton
              as="a"
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#171717] bg-[#171717] px-6 py-3.5 text-sm font-bold text-[#F8F1E5] shadow-[4px_4px_0px_#B99AFF] transition duration-200 hover:-translate-y-1 hover:bg-[#FF702E] hover:text-[#171717] hover:shadow-[4px_4px_0px_#171717]"
              onClick={(e) => {
                e.stopPropagation();
                launchConfetti(window.innerWidth / 2, window.innerHeight / 2);
              }}
            >
              Explore my work <ArrowUpRight size={17} />
            </MagneticButton>

            <a
              href="#about"
              className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#171717] underline decoration-[#FF702E] decoration-2 underline-offset-8 transition hover:text-[#FF702E]"
            >
              A little about me <ArrowDown size={14} />
            </a>

            <ResumeDownload />
          </div>

          <p className="mt-9 font-['Kalam'] text-base italic text-[#65574E] sm:text-lg">
            making cool things, breaking things, learning things. ♡
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="relative z-10 mx-auto w-full max-w-md md:max-w-lg"
        >
          <HeroPortrait />
          <DragSticker className="absolute -bottom-1 right-1 z-20 hidden sm:block">
          <motion.div
            animate={{ y: [0, -7, 0], rotate: [5, 0, 5] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="border-2 border-[#171717] bg-[#F8F1E5] px-4 py-3 text-center shadow-[4px_4px_0px_#171717]"
          >
            <span className="block font-mono text-[9px] font-bold uppercase tracking-[0.2em]">
              currently
            </span>
            <span className="mt-1 block text-sm font-black">
              dreaming & building <Sparkles className="inline" size={14} />
            </span>
          </motion.div>
          </DragSticker>
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 right-8 hidden font-['Kalam'] text-sm italic text-[#716858] md:block"
        >
          psst… the stickers peel off ✳ scroll for the good stuff ↓
        </div>
      </section>

      <section
        id="about"
        className="relative overflow-hidden bg-[#F8F1E5] px-5 py-20 text-[#171717] sm:px-8 md:py-28 lg:px-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-24 h-56 w-56 rounded-full bg-[#B99AFF]/35 sm:h-72 sm:w-72"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 left-[8%] rotate-12 text-5xl text-[#FF702E]"
        >
          ✳
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <ScrollReveal>
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="border-2 border-[#171717] bg-[#E5FF4F] px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] shadow-[3px_3px_0px_#171717]">
                01 / A little about me
              </span>
              <motion.span
                animate={{ rotate: [4, -4, 4] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="font-['Kalam'] text-lg italic text-[#FF702E]"
              >
                hello, you! ♡
              </motion.span>
            </div>

            <h2 className="max-w-2xl text-4xl font-black leading-[0.98] tracking-[-0.055em] sm:text-5xl md:text-6xl">
              A little bit of me,
              <br />
              <span className="font-['Kalam'] italic text-[#FF702E]">
                a lot of ideas.
              </span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-8 text-[#514A43] sm:text-lg">
              I’m Bhumika, a Computer Science student who enjoys bringing ideas
              to life through code and thoughtful design. I love making digital
              experiences that feel intuitive, interactive, and a little
              unexpected — the kind that are useful, but also fun to explore.
            </p>

            <p className="mt-4 max-w-2xl text-base leading-8 text-[#514A43]">
              I’m happiest when I’m learning a new tool, experimenting with an
              interface, or figuring out how to turn a messy problem into
              something clear and useful. For me, the best projects mix
              curiosity, creativity, and a purpose.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {["creative coding", "UI experiments", "full-stack builds", "always learning"].map(
                (interest, index) => (
                  <motion.span
                    key={interest}
                    whileHover={{ y: -3, rotate: index % 2 === 0 ? -2 : 2 }}
                    className={`rounded-full border border-[#171717]/20 px-4 py-2 text-xs font-bold ${
                      index === 0
                        ? "bg-[#E5FF4F]"
                        : index === 1
                          ? "bg-[#B99AFF]"
                          : index === 2
                            ? "bg-[#FF702E]/20"
                            : "bg-[#FFF9F1]"
                    }`}
                  >
                    {interest}
                  </motion.span>
                )
              )}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.12} className="relative mx-auto grid w-full max-w-xl grid-cols-2 gap-4 pb-6 pt-4 sm:gap-5">
            <motion.article
              whileHover={{ y: -6, rotate: -2 }}
              className="relative rotate-[-4deg] rounded-sm border border-[#171717]/10 bg-[#FFF9F1] p-5 shadow-[7px_8px_0px_#171717] sm:p-6"
            >
              <div
                aria-hidden="true"
                className="absolute -top-3 left-1/2 h-7 w-16 -translate-x-1/2 rotate-[-5deg] bg-[#B99AFF]/80"
              />
              <span className="text-3xl" aria-hidden="true">✏️</span>
              <h3 className="mt-4 text-xl font-black leading-tight sm:text-2xl">
                Design with
                <br />a purpose.
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#514A43]">
                I care about the little details that make an experience feel
                clear, thoughtful, and easy to use.
              </p>
              <span className="mt-5 block font-['Kalam'] text-sm italic text-[#FF702E]">
                details matter ♡
              </span>
            </motion.article>

            <motion.article
              whileHover={{ y: -6, rotate: 2 }}
              className="relative mt-10 rotate-[3deg] rounded-sm border border-[#171717]/10 bg-[#E5FF4F] p-5 shadow-[7px_8px_0px_#171717] sm:mt-12 sm:p-6"
            >
              <div
                aria-hidden="true"
                className="absolute -top-3 left-1/2 h-7 w-16 -translate-x-1/2 rotate-[4deg] bg-[#FF702E]/70"
              />
              <span className="text-3xl" aria-hidden="true">⌘</span>
              <h3 className="mt-4 text-xl font-black leading-tight sm:text-2xl">
                Build, break,
                <br />learn.
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#514A43]">
                From full-stack apps to playful experiments, I learn best by
                making things and improving them.
              </p>
              <span className="mt-5 block font-['Kalam'] text-sm italic">
                progress over perfect ✳
              </span>
            </motion.article>

            <motion.article
              whileHover={{ y: -6, rotate: 2 }}
              className="relative col-span-2 mx-auto w-[88%] rotate-[1deg] rounded-sm border border-[#171717]/10 bg-[#B99AFF] p-5 shadow-[7px_8px_0px_#171717] sm:p-6"
            >
              <div
                aria-hidden="true"
                className="absolute -top-3 left-1/2 h-7 w-16 -translate-x-1/2 rotate-[-3deg] bg-[#F8F1E5]/90"
              />
              <div className="flex items-start gap-4">
                <span className="text-3xl" aria-hidden="true">☕</span>
                <div>
                  <h3 className="text-xl font-black sm:text-2xl">
                    Curious by default.
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-6 text-[#171717]/80">
                    Inspiration can come from anywhere — a clever interaction,
                    a new technology, a real-world problem, or a late-night
                    “what if?”.
                  </p>
                  <span className="mt-3 block font-['Kalam'] text-sm italic">
                    collect ideas, make them real ↗
                  </span>
                </div>
              </div>
            </motion.article>

            <motion.span
              aria-hidden="true"
              animate={{ rotate: [0, 15, -8, 0], scale: [1, 1.08, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-1 top-0 z-10 text-5xl text-[#FF702E] sm:-right-3"
            >
              ✳
            </motion.span>
            <span
              aria-hidden="true"
              className="absolute -bottom-1 left-1/4 -z-0 font-['Kalam'] text-sm italic text-[#716858]"
            >
              little steps, big ideas
            </span>
          </ScrollReveal>
        </div>
        <QuickFacts />
      </section>

      <TechMarquee />

      <ProjectCarousel />

      <MoreBuilds />

      <DoodlePad />

      <footer
        id="contact"
        className="relative overflow-hidden bg-[#171717] px-5 pb-28 pt-16 text-[#F8F1E5] sm:px-8 sm:pt-20 lg:px-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-10 h-44 w-44 rounded-full border-[18px] border-[#B99AFF]/25 sm:h-60 sm:w-60"
        />
        <motion.span
          aria-hidden="true"
          animate={{ rotate: [0, 12, -10, 0], y: [0, -7, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute right-[22%] top-14 text-4xl text-[#FF702E] sm:text-5xl"
        >
          ✳
        </motion.span>

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <span className="rotate-[-2deg] border-2 border-[#171717] bg-[#E5FF4F] px-3 py-2 font-mono text-[10px] font-black uppercase tracking-[0.2em] text-[#171717] shadow-[4px_4px_0px_#B99AFF]">
              One last thing ✳
            </span>
            <span className="font-['Kalam'] text-lg italic text-[#B99AFF]">you made it to the end! ♡</span>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
            <div className="max-w-3xl">
              <h2 className="text-5xl font-black leading-[0.95] tracking-[-0.06em] text-[#F8F1E5] sm:text-6xl md:text-7xl lg:text-8xl">
                Have an idea?
                <br />
                <span className="font-['Kalam'] italic text-[#FF702E]">Let’s make it real.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-[#F8F1E5]/75 sm:text-lg">
                Whether it’s a cool project, an interesting opportunity, or just a conversation about tech — my inbox is open.
              </p>
              <div className="mt-6 inline-flex rotate-[-2deg] items-center gap-2 border border-[#F8F1E5]/20 bg-[#F8F1E5]/5 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#E5FF4F]">
                <span className="h-2 w-2 rounded-full bg-[#E5FF4F] shadow-[0_0_0_4px_rgba(229,255,79,0.15)]" />
                Available for opportunities
              </div>
            </div>

            <div className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div aria-hidden="true" className="absolute -right-2 -top-4 z-20 h-7 w-16 rotate-[7deg] bg-[#FF702E]/80" />
              <MagneticButton
                as="a"
                href="mailto:bhumikau165@gmail.com"
                className="group flex min-w-0 items-center gap-4 border-2 border-[#F8F1E5]/15 bg-[#F8F1E5] p-4 text-[#171717] shadow-[5px_5px_0px_#B99AFF] transition hover:-translate-y-1 hover:rotate-[-1deg] hover:shadow-[7px_7px_0px_#E5FF4F] sm:p-5"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center bg-[#E5FF4F]"><Mail size={23} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-black/55">Drop me a line</span>
                  <span className="mt-1 block break-all text-sm font-bold sm:text-base">bhumikau165@gmail.com</span>
                </span>
                <ArrowUpRight size={20} className="shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </MagneticButton>
              <CopyEmail email="bhumikau165@gmail.com" />

              <a
                href="https://www.linkedin.com/in/bhumika-u-94b19732b"
                target="_blank"
                rel="noreferrer"
                className="group flex min-w-0 items-center gap-4 border-2 border-[#171717] bg-[#B99AFF] p-4 text-[#171717] shadow-[5px_5px_0px_#F8F1E5] transition hover:-translate-y-1 hover:rotate-[1deg] hover:shadow-[7px_7px_0px_#FF702E] sm:p-5"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center bg-[#F8F1E5]"><BriefcaseBusiness size={23} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[9px] font-bold uppercase tracking-[0.18em]">Let’s connect</span>
                  <span className="mt-1 block text-base font-black">LinkedIn</span>
                </span>
                <ArrowUpRight size={20} className="shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              <a
                href="https://github.com/bhumikau1605"
                target="_blank"
                rel="noreferrer"
                className="group flex min-w-0 items-center gap-4 border-2 border-[#F8F1E5]/15 bg-[#E5FF4F] p-4 text-[#171717] shadow-[5px_5px_0px_#FF702E] transition hover:-translate-y-1 hover:rotate-[-1deg] hover:shadow-[7px_7px_0px_#B99AFF] sm:p-5"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center bg-[#171717] text-[#F8F1E5]"><Code2 size={23} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[9px] font-bold uppercase tracking-[0.18em]">What I’m building</span>
                  <span className="mt-1 block text-base font-black">GitHub</span>
                </span>
                <ArrowUpRight size={20} className="shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </div>
          </div>

          <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/15 pt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 sm:flex-row sm:items-center">
            <span>Bhumika / Portfolio</span>
            <span className="inline-flex items-center gap-2">Made with curiosity <Heart size={12} className="text-[#FF702E]" fill="currentColor" /></span>
            <a href="#home" className="inline-flex w-fit items-center gap-2 text-[#E5FF4F] transition hover:text-[#FF702E]">Back to top <ArrowUpRight size={14} /></a>
          </div>
        </div>
      </footer>
      <Dock />
      </main>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CursorTrail />
      <PageWipeProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:projectId" element={<ProjectDetails />} />
          {/* Any other address gets the "wrong door" page. */}
          <Route path="*" element={<ProjectDetails />} />
        </Routes>
      </PageWipeProvider>
    </MotionConfig>
  );
}
