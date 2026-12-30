import { useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BarChart3,
  Check,
  Copy,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  CREDENTIALS,
  EXPERIENCE,
  HIGHLIGHTS,
  PIPELINE_STAGES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "./data/portfolioData";
import {
  ClipRevealMedia,
  CountUpStat,
  Eyebrow,
  PreloaderCurtain,
  SplitWords,
} from "./components/MotionPrimitives";
import { AnalystMotionStage } from "./components/AnalystMotionStage";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 7) % 86)}%`,
  top: `${12 + ((i * 13) % 74)}%`,
  delay: `${(i % 5) * 0.9}s`,
  duration: `${7 + (i % 5)}s`,
  size: i % 3 === 0 ? "h-1 w-1" : "h-0.5 w-0.5",
}));

export default function App() {
  const [headerSolid, setHeaderSolid] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const [activeXlCol, setActiveXlCol] = useState("ALL");
  const [copied, setCopied] = useState(false);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setHeaderSolid(latest > 60);
  });

  // Horizontal Reel scroll scrub (Power BI opens on scroll)
  const reelRef = useRef(null);
  const { scrollYProgress: reelProgress } = useScroll({
    target: reelRef,
    offset: ["start start", "end end"],
  });
  const reelX = useTransform(reelProgress, [0, 0.18, 1], ["0%", "0%", "-54%"]);
  const reelBg = useTransform(
    reelProgress,
    [0, 0.45, 1],
    ["#04070c", "#081424", "#060d18"]
  );
  const pbiCanvasScale = useTransform(reelProgress, [0, 0.18], [0.92, 1]);
  const pbiCanvasOpacity = useTransform(reelProgress, [0, 0.12], [0.55, 1]);
  const pbiBarGrowth = useTransform(reelProgress, [0, 0.22], [0.25, 1]);
  const pbiCardsReveal = useTransform(reelProgress, [0.08, 0.24], [0.35, 1]);

  // XL Skills Workbook scroll-scrubbed opening
  const xlRef = useRef(null);
  const { scrollYProgress: xlProgress } = useScroll({
    target: xlRef,
    offset: ["start end", "center center"],
  });
  const xlClipPath = useTransform(
    xlProgress,
    [0, 0.75],
    ["inset(14% 6% 14% 6%)", "inset(0% 0% 0% 0%)"]
  );
  const xlScale = useTransform(xlProgress, [0, 0.75], [0.95, 1]);
  const xlOpacity = useTransform(xlProgress, [0, 0.55], [0.3, 1]);

  // Sticky Chapter Split scroll sync
  const chapterRef = useRef(null);
  const { scrollYProgress: chapterProgress } = useScroll({
    target: chapterRef,
    offset: ["start center", "end center"],
  });
  useMotionValueEvent(chapterProgress, "change", (v) => {
    const idx = Math.min(
      PIPELINE_STAGES.length - 1,
      Math.max(0, Math.floor(v * PIPELINE_STAGES.length))
    );
    setActiveChapter(idx);
  });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const visibleSkillGroups =
    activeXlCol === "ALL"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.title === activeXlCol);

  return (
    <MotionConfig reducedMotion="user">
      <PreloaderCurtain />

      <div className="font-body min-h-screen overflow-x-clip bg-[#04070c] text-[#f3efe6]">
        {/* Transparent-to-Frosted Header */}
        <header
          className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
            headerSolid
              ? "border-b border-[#f3efe6]/10 bg-[#060d18]/85 backdrop-blur-md"
              : "border-b border-transparent bg-transparent"
          }`}
        >
          <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
            <a
              href="#top"
              className="font-display text-xl font-light tracking-[0.28em] text-[#f3efe6] uppercase"
            >
              Jeevanantham
            </a>

            <nav className="hidden items-center gap-8 md:flex">
              {[
                { label: "Projects", href: "#projects" },
                { label: "Pipeline", href: "#pipeline" },
                { label: "Experience", href: "#experience" },
                { label: "Skills", href: "#skills" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-eyebrow text-[11px] uppercase tracking-[0.28em] text-[#f3efe6]/70 transition-colors hover:text-[#d4af37]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                className="font-eyebrow inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/40 px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-[#d4af37] transition hover:bg-[#d4af37] hover:text-[#04070c]"
              >
                Resume
              </a>
              <a
                href="#contact"
                className="font-eyebrow rounded-full bg-[#d4af37] px-5 py-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[#04070c] transition hover:bg-[#e8c97a]"
              >
                Connect
              </a>
            </nav>

            <a
              href="#contact"
              className="font-eyebrow rounded-full border border-[#d4af37]/50 px-4 py-1.5 text-[10px] uppercase tracking-[0.25em] text-[#d4af37] md:hidden"
            >
              Connect
            </a>
          </div>
        </header>

        {/* 1. Cinematic Aurelia Hero */}
        <section
          id="top"
          className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#060d18] px-6 pt-32 pb-12 lg:px-10"
        >
          {/* Ambient Light & Particles */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-24 left-1/4 h-[520px] w-[520px] rounded-full bg-[#d4af37]/10 blur-[150px]" />
            <div className="absolute bottom-0 right-1/4 h-[420px] w-[420px] rounded-full bg-[#12324a]/40 blur-[140px]" />
            {PARTICLES.map((p) => (
              <span
                key={p.id}
                className={`absolute rounded-full bg-[#d4af37]/70 ${p.size}`}
                style={{
                  left: p.left,
                  top: p.top,
                  animation: `floaty ${p.duration} ease-in-out ${p.delay} infinite`,
                }}
              />
            ))}
          </div>

          <div className="relative z-10 mx-auto my-auto w-full max-w-7xl">
            <Eyebrow>Bengaluru, India · Data &amp; ERP Analyst</Eyebrow>

            <h1 className="font-display mt-8 text-[clamp(3.1rem,8.5vw,7.4rem)] font-light leading-[0.95] tracking-tight text-[#f3efe6]">
              <SplitWords text="Precision Data." delay={0.95} immediate />
              <br />
              <SplitWords
                text="Trusted Finance."
                delay={1.15}
                italicIndices={[0, 1]}
                immediate
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.9, ease: LUXURY_EASE }}
              className="mt-8 max-w-xl text-sm leading-relaxed text-[#f3efe6]/70 sm:text-base"
            >
              {PROFILE.tagline} Engineering automated Python, SQL, and NetSuite ERP pipelines
              processing <span className="text-[#f3efe6]">50,000+ daily transactions</span> across
              Amazon, Walmart, Target Plus, and Shopee.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 1.05, ease: LUXURY_EASE }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="font-eyebrow animate-glowpulse inline-flex items-center gap-2 rounded-full bg-[#d4af37] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.28em] text-[#04070c] transition-transform duration-300 hover:scale-[1.04]"
              >
                View Selected Work
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="font-eyebrow inline-flex items-center gap-2 rounded-full border border-[#f3efe6]/20 px-6 py-3.5 text-[11px] uppercase tracking-[0.26em] text-[#f3efe6]/85 transition hover:border-[#d4af37]/60 hover:text-[#d4af37]"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="font-eyebrow inline-flex items-center gap-2 rounded-full border border-[#f3efe6]/20 px-6 py-3.5 text-[11px] uppercase tracking-[0.26em] text-[#f3efe6]/85 transition hover:border-[#d4af37]/60 hover:text-[#d4af37]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </motion.div>
          </div>

          <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between pt-10">
            <span className="font-eyebrow text-[10px] uppercase tracking-[0.32em] text-[#f3efe6]/45">
              {PROFILE.availability}
            </span>
            <a
              href="#metrics"
              className="font-eyebrow animate-bob inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-[#d4af37]"
            >
              Scroll <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        {/* 2. Count-Up Metrics Editorial Band */}
        <section id="metrics" className="border-y border-[#f3efe6]/10 bg-[#04070c] py-20 px-6 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {HIGHLIGHTS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.7, delay: idx * 0.08, ease: LUXURY_EASE }}
                  className="border-l border-[#d4af37]/30 pl-6"
                >
                  <p className="font-display text-5xl font-light text-[#e8c97a]">
                    <CountUpStat value={item.value} />
                  </p>
                  <p className="font-eyebrow mt-3 text-[11px] uppercase tracking-[0.25em] text-[#f3efe6]">
                    {item.label}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#f3efe6]/60">{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 2.5 Scroll-Scrubbed Analyst Tools & Live ETL Stream */}
        <AnalystMotionStage />

        {/* 3. Projects Opening from Power BI Studio (Horizontal Scroll Reel) */}
        <section id="projects" ref={reelRef} className="relative lg:h-[260vh]">
          <motion.div
            style={{ backgroundColor: reelBg }}
            className="transition-colors duration-700 lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:overflow-hidden"
          >
            {/* Desktop Horizontal Track */}
            <motion.div
              style={{ x: reelX }}
              className="hidden lg:flex lg:items-center lg:gap-10 lg:px-16 will-change-transform"
            >
              {/* Power BI Scroll-Opening Intro Column */}
              <motion.div
                style={{ scale: pbiCanvasScale, opacity: pbiCanvasOpacity }}
                className="w-[32vw] shrink-0 pr-6"
              >
                <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-amber-400/35 bg-amber-500/10 px-3.5 py-1.5">
                  <BarChart3 className="h-4 w-4 text-amber-400" />
                  <span className="font-eyebrow text-[10px] font-medium uppercase tracking-[0.28em] text-amber-300">
                    Power BI · Executive Canvas
                  </span>
                </div>

                <h2 className="font-display text-5xl font-light leading-[1.02] text-[#f3efe6]">
                  <SplitWords text="Projects Opened from Power BI" italicIndices={[3, 4]} />
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#f3efe6]/65">
                  Scroll to open the Power BI KPI canvas and glide into production reconciliation suites, real-time order monitors, and BI pipelines.
                </p>

                {/* Scroll-Scrubbed Power BI KPI Bars */}
                <div className="mt-7 rounded-sm border border-amber-400/25 bg-[#04070c]/90 p-4 shadow-lg shadow-amber-500/5">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-amber-300">
                    <span>BI Report · 48K Net</span>
                    <span className="text-teal-300">86.64% FBA</span>
                  </div>
                  <motion.div
                    style={{ scaleY: pbiBarGrowth }}
                    className="mt-3 flex h-14 origin-bottom items-end gap-2"
                  >
                    {[35, 55, 48, 80, 66, 95, 88].map((h, i) => (
                      <div
                        key={i}
                        style={{ height: `${h}%` }}
                        className="flex-1 rounded-t-xs bg-gradient-to-t from-teal-500/80 to-amber-400"
                      />
                    ))}
                  </motion.div>
                </div>
              </motion.div>

              {PROJECTS.map((project, idx) => (
                <motion.div
                  key={project.id}
                  style={{ opacity: pbiCardsReveal }}
                  className="group relative flex h-[70vh] w-[42vw] shrink-0 flex-col justify-between overflow-hidden rounded-sm border border-[#f3efe6]/12 bg-[#060d18]"
                >
                  {project.image ? (
                    <ClipRevealMedia
                      src={project.image}
                      alt={project.title}
                      className="h-[54%] w-full border-b border-[#f3efe6]/10"
                    />
                  ) : (
                    <div className="flex h-[54%] w-full flex-col justify-end border-b border-[#f3efe6]/10 bg-gradient-to-br from-[#122348] via-[#091224] to-[#04070c] p-8">
                      <span className="font-eyebrow text-[10px] uppercase tracking-[0.35em] text-[#d4af37]">
                        Live Production Deployment
                      </span>
                      <p className="font-display mt-2 text-4xl font-light italic text-[#f3efe6]">
                        Crave Corner · MERN
                      </p>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <span className="font-eyebrow text-[10px] uppercase tracking-[0.32em] text-amber-300">
                        0{idx + 1} · {project.badge}
                      </span>
                      <h3 className="font-display mt-2 text-3xl font-light text-[#f3efe6]">
                        {project.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#f3efe6]/65">
                        {project.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#f3efe6]/10 pt-4">
                      <div className="flex flex-wrap gap-2">
                        {project.stack.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="font-eyebrow text-[10px] uppercase tracking-[0.2em] text-[#f3efe6]/55"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-3">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-eyebrow inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.25em] text-[#d4af37] hover:underline"
                        >
                          Code <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-eyebrow inline-flex items-center gap-1 rounded-full bg-[#d4af37] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#04070c]"
                          >
                            Live <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Mobile/Tablet Vertical Project Cards */}
            <div className="space-y-8 px-6 py-16 lg:hidden">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1">
                <BarChart3 className="h-3.5 w-3.5 text-amber-400" />
                <span className="font-eyebrow text-[10px] uppercase tracking-[0.25em] text-amber-300">
                  Power BI · Executive Canvas
                </span>
              </div>
              <h2 className="font-display text-4xl font-light text-[#f3efe6]">
                Projects Opened from <span className="italic text-[#e8c97a]">Power BI</span>
              </h2>
              <div className="grid gap-6">
                {PROJECTS.map((project, idx) => (
                  <div
                    key={project.id}
                    className="group overflow-hidden rounded-sm border border-[#f3efe6]/12 bg-[#060d18]"
                  >
                    {project.image && (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="aspect-[16/9] w-full object-cover object-top"
                      />
                    )}
                    <div className="p-6">
                      <span className="font-eyebrow text-[10px] uppercase tracking-[0.3em] text-amber-300">
                        0{idx + 1} · {project.badge}
                      </span>
                      <h3 className="font-display mt-2 text-2xl font-light text-[#f3efe6]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#f3efe6]/65">
                        {project.summary}
                      </p>
                      <div className="mt-4 flex gap-3">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-eyebrow inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.25em] text-[#d4af37]"
                        >
                          Source Code <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-eyebrow inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.25em] text-[#f3efe6]"
                          >
                            Live App <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* 4. Interactive Sticky Chapter Split (#pipeline) */}
        <section id="pipeline" ref={chapterRef} className="relative bg-[#04070c] py-20 lg:h-[250vh] lg:py-0">
          <div className="mx-auto max-w-7xl px-6 lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:gap-16 lg:px-10">
            {/* Left Crossfading Stage Panel */}
            <div className="hidden lg:block lg:w-1/2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={PIPELINE_STAGES[activeChapter].step}
                  initial={{ opacity: 0.25, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0.25, y: -6 }}
                  transition={{ duration: 0.22, ease: LUXURY_EASE }}
                  className="relative flex h-[440px] flex-col justify-between overflow-hidden rounded-sm border border-[#d4af37]/25 bg-gradient-to-br from-[#0a1628] via-[#060d18] to-[#04070c] p-10"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-eyebrow text-[11px] uppercase tracking-[0.35em] text-[#d4af37]">
                      Architecture · Stage {PIPELINE_STAGES[activeChapter].step}
                    </span>
                    <span className="font-display text-5xl font-light text-[#d4af37]/30">
                      {PIPELINE_STAGES[activeChapter].step}
                    </span>
                  </div>

                  <div>
                    <p className="font-eyebrow text-[11px] uppercase tracking-[0.28em] text-[#e8c97a]">
                      {PIPELINE_STAGES[activeChapter].subtitle}
                    </p>
                    <h3 className="font-display mt-3 text-4xl font-light text-[#f3efe6]">
                      {PIPELINE_STAGES[activeChapter].title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#f3efe6]/70">
                      {PIPELINE_STAGES[activeChapter].detail}
                    </p>
                  </div>

                  <div className="h-px w-full bg-gradient-to-r from-[#d4af37]/60 via-[#d4af37]/15 to-transparent" />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Interactive Chapter List */}
            <div className="lg:w-1/2">
              <Eyebrow>ETL &amp; Reconciliation Flow</Eyebrow>
              <h2 className="font-display mt-4 text-4xl font-light text-[#f3efe6] sm:text-5xl">
                <SplitWords text="From Raw Feeds to Audit-Ready Books" italicIndices={[4, 5]} />
              </h2>

              <div className="mt-10 space-y-5">
                {PIPELINE_STAGES.map((stage, idx) => {
                  const isActive = activeChapter === idx;
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      onClick={() => setActiveChapter(idx)}
                      className={`group block w-full border-b border-[#f3efe6]/10 pb-5 text-left transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-45 hover:opacity-80"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        {isActive && (
                          <motion.span
                            layoutId="chapter-dash"
                            className="h-px w-7 bg-[#d4af37]"
                          />
                        )}
                        <span className="font-eyebrow text-[10px] uppercase tracking-[0.3em] text-[#d4af37]">
                          {stage.step}
                        </span>
                        <h3 className="font-display text-2xl font-light text-[#f3efe6] sm:text-3xl">
                          {stage.title}
                        </h3>
                      </div>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-2 pl-12 text-xs leading-relaxed text-[#f3efe6]/70"
                        >
                          {stage.subtitle} — {stage.detail}
                        </motion.p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Experience & Skills (Skills Opened from Excel / XL Workbook) */}
        <section id="experience" className="border-t border-[#f3efe6]/10 bg-[#060d18] py-24 px-6 lg:px-10">
          <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow>Career</Eyebrow>
              <h2 className="font-display mt-4 text-4xl font-light text-[#f3efe6] sm:text-5xl">
                Experience
              </h2>

              <div className="mt-10 space-y-8 border-l border-[#d4af37]/25 pl-7">
                {EXPERIENCE.map((exp) => (
                  <motion.div
                    key={`${exp.company}-${exp.period}`}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, ease: LUXURY_EASE }}
                    className="relative"
                  >
                    <span className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full border border-[#060d18] bg-[#d4af37]" />
                    <span className="font-eyebrow text-[10px] uppercase tracking-[0.3em] text-[#d4af37]">
                      {exp.period}
                    </span>
                    <h3 className="font-display mt-1 text-2xl font-light text-[#f3efe6]">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-[#e8c97a]/85">{exp.company}</p>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#f3efe6]/65 sm:text-sm">
                      {exp.points.map((pt, i) => (
                        <li key={i} className="flex gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#d4af37]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Excel (XL) Workbook Skills Matrix (Scroll-Scrubbed Opening) */}
            <div id="skills" ref={xlRef} className="space-y-10 lg:col-span-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1">
                  <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="font-eyebrow text-[10px] uppercase tracking-[0.28em] text-emerald-300">
                    XL · Skills Workbook
                  </span>
                </div>
                <h2 className="font-display mt-4 text-4xl font-light text-[#f3efe6]">
                  Skills Opened from <span className="italic text-emerald-300">XL</span>
                </h2>

                {/* Scroll-Scrubbed Excel Sheet Frame */}
                <motion.div
                  style={{ clipPath: xlClipPath, scale: xlScale, opacity: xlOpacity }}
                  className="mt-6 overflow-hidden rounded-sm border border-emerald-500/30 bg-[#04070c]"
                >
                  {/* Formula Bar */}
                  <div className="flex items-center gap-3 border-b border-emerald-500/20 bg-emerald-950/30 px-4 py-2.5 font-mono text-xs">
                    <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-bold text-emerald-300">
                      fx
                    </span>
                    <span className="truncate text-emerald-100/85">
                      =FILTER(SKILLS_MATRIX, CATEGORY=&quot;{activeXlCol}&quot;)
                    </span>
                  </div>

                  {/* Sheet Column Filter Tabs */}
                  <div className="flex flex-wrap border-b border-[#f3efe6]/10 bg-[#070d16] text-[10px] font-mono">
                    {["ALL", ...SKILL_GROUPS.map((g) => g.title)].map((col, idx) => {
                      const active = activeXlCol === col;
                      const colLetter = idx === 0 ? "★" : String.fromCharCode(64 + idx);
                      return (
                        <button
                          key={col}
                          type="button"
                          onClick={() => setActiveXlCol(col)}
                          className={`border-r border-[#f3efe6]/10 px-3 py-2 transition-colors ${
                            active
                              ? "bg-emerald-500/20 font-semibold text-emerald-300"
                              : "text-slate-400 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          {colLetter}: {col === "ALL" ? "All Sheets" : col}
                        </button>
                      );
                    })}
                  </div>

                  {/* Excel Rows */}
                  <div className="divide-y divide-[#f3efe6]/10">
                    {visibleSkillGroups.map((group, rowIdx) => (
                      <div key={group.title} className="grid grid-cols-12">
                        <div className="col-span-1 flex items-center justify-center border-r border-[#f3efe6]/10 bg-[#070d16] py-4 font-mono text-[11px] text-emerald-400/70">
                          {rowIdx + 1}
                        </div>
                        <div className="col-span-11 p-4">
                          <p className="font-eyebrow text-[10px] uppercase tracking-[0.25em] text-emerald-300">
                            {group.title}
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {group.items.map((skill) => (
                              <span
                                key={skill}
                                className="border border-emerald-500/25 bg-emerald-500/5 px-2.5 py-1 font-mono text-xs text-[#f3efe6]/90 transition-colors hover:border-emerald-400 hover:bg-emerald-500/15"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              <div>
                <h3 className="font-display text-2xl font-light text-[#f3efe6]">
                  Education &amp; Credentials
                </h3>
                <div className="mt-4 space-y-3">
                  {CREDENTIALS.map((cred) => (
                    <div
                      key={cred.title}
                      className="flex items-start justify-between gap-4 border-b border-[#f3efe6]/10 pb-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#f3efe6]">{cred.title}</p>
                        <p className="mt-0.5 text-xs text-[#f3efe6]/55">{cred.org}</p>
                      </div>
                      <span className="font-eyebrow shrink-0 text-[10px] uppercase tracking-[0.22em] text-[#d4af37]">
                        {cred.meta}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Closing Finale (#contact) */}
        <section
          id="contact"
          className="relative flex min-h-[75vh] flex-col items-center justify-center overflow-hidden border-t border-[#f3efe6]/10 bg-[#04070c] px-6 py-24 text-center"
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d4af37]/10 blur-[150px]" />
          </div>

          <div className="relative z-10 max-w-2xl">
            <div className="flex justify-center">
              <Eyebrow>Let&apos;s Collaborate</Eyebrow>
            </div>
            <h2 className="font-display mt-6 text-4xl font-light leading-tight text-[#f3efe6] sm:text-6xl">
              <SplitWords text="Ready to Build Reliable Data Systems." italicIndices={[3, 4]} />
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#f3efe6]/65 sm:text-base">
              Available for Data Analyst, ETL Automation, NetSuite ERP, and Full-Stack roles.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-[#f3efe6]/70">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#d4af37]" />
                {PROFILE.location}
              </span>
              <a href={`tel:${PROFILE.phone}`} className="inline-flex items-center gap-1.5 hover:text-[#d4af37]">
                <Phone className="h-3.5 w-3.5 text-[#d4af37]" />
                {PROFILE.phone}
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={copyEmail}
                className="font-eyebrow animate-glowpulse inline-flex items-center gap-2 rounded-full bg-[#d4af37] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.28em] text-[#04070c] transition-transform duration-300 hover:scale-[1.04]"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "Email Copied" : PROFILE.email}
              </button>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-eyebrow inline-flex items-center gap-2 rounded-full border border-[#f3efe6]/20 px-6 py-3.5 text-[11px] uppercase tracking-[0.25em] text-[#f3efe6] transition hover:border-[#d4af37]/60 hover:text-[#d4af37]"
              >
                <Mail className="h-3.5 w-3.5" />
                Send Email
              </a>
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                className="font-eyebrow inline-flex items-center gap-2 rounded-full border border-[#f3efe6]/20 px-6 py-3.5 text-[11px] uppercase tracking-[0.25em] text-[#f3efe6] transition hover:border-[#d4af37]/60 hover:text-[#d4af37]"
              >
                <FileText className="h-3.5 w-3.5" />
                Resume
              </a>
            </div>
          </div>
        </section>

        {/* Minimal Footer */}
        <footer className="border-t border-[#f3efe6]/10 bg-[#04070c] py-10 px-6 text-center">
          <p className="font-display text-lg font-light tracking-[0.35em] text-[#f3efe6]/80 uppercase">
            Jeevanantham R
          </p>
          <p className="font-eyebrow mt-3 text-[10px] uppercase tracking-[0.3em] text-[#f3efe6]/40">
            © {new Date().getFullYear()} · Local Preview · Ready to Push on Confirmation
          </p>
        </footer>
      </div>
    </MotionConfig>
  );
}
