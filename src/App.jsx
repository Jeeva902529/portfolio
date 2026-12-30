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
  SplitWords,
} from "./components/MotionPrimitives";
import { MiniReconciliationDemo } from "./components/MiniReconciliationDemo";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export default function App() {
  const [headerSolid, setHeaderSolid] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const [activeXlCol, setActiveXlCol] = useState("ALL");
  const [copied, setCopied] = useState(false);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setHeaderSolid(latest > 60);
  });

  // Horizontal Reel scroll scrub
  const reelRef = useRef(null);
  const { scrollYProgress: reelProgress } = useScroll({
    target: reelRef,
    offset: ["start start", "end end"],
  });
  const reelX = useTransform(reelProgress, [0, 0.12, 1], ["0%", "0%", "-54%"]);
  const reelBg = useTransform(
    reelProgress,
    [0, 0.45, 1],
    ["#04070c", "#081424", "#060d18"]
  );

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
              className="font-display text-xl font-light tracking-[0.22em] text-[#f3efe6] uppercase"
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
                  className="font-eyebrow text-xs uppercase tracking-[0.2em] text-[#f3efe6]/75 transition-colors hover:text-[#d4af37]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                className="font-eyebrow inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/45 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#d4af37] transition hover:bg-[#d4af37] hover:text-[#04070c]"
              >
                <FileText className="h-3.5 w-3.5" />
                Resume
              </a>
              <a
                href="#contact"
                className="font-eyebrow rounded-full bg-[#d4af37] px-5 py-2 text-xs font-medium uppercase tracking-[0.18em] text-[#04070c] transition hover:bg-[#e8c97a]"
              >
                Connect
              </a>
            </nav>

            {/* Mobile Header Actions (Resume + Connect) */}
            <div className="flex items-center gap-2 md:hidden">
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                className="font-eyebrow inline-flex items-center gap-1 rounded-full border border-[#d4af37]/50 px-3.5 py-1.5 text-xs uppercase tracking-[0.15em] text-[#d4af37]"
              >
                <FileText className="h-3.5 w-3.5" />
                Resume
              </a>
              <a
                href="#contact"
                className="font-eyebrow rounded-full bg-[#d4af37] px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.15em] text-[#04070c]"
              >
                Connect
              </a>
            </div>
          </div>
        </header>

        {/* 1. Hero + Mini Reconciliation Demo */}
        <section
          id="top"
          className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#060d18] px-6 pt-28 pb-12 lg:px-10"
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-24 left-1/4 h-[480px] w-[480px] rounded-full bg-[#d4af37]/10 blur-[140px]" />
            <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-[#12324a]/40 blur-[140px]" />
          </div>

          <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow>Data Analyst · Bengaluru, India</Eyebrow>

              <h1 className="font-display mt-6 text-[clamp(2.8rem,6vw,5.4rem)] font-light leading-[0.98] tracking-tight text-[#f3efe6]">
                <SplitWords text="Precision Data." immediate />
                <br />
                <SplitWords
                  text="Trusted Finance."
                  delay={0.15}
                  italicIndices={[1]}
                  immediate
                />
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#f3efe6]/75 sm:text-base">
                {PROFILE.tagline} Data Analyst building automated Python, SQL, and NetSuite ERP
                pipelines processing <span className="text-[#f3efe6]">50,000+ daily transactions</span>{" "}
                across Amazon, Walmart, Target Plus, and Shopee.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="font-eyebrow inline-flex items-center gap-2 rounded-full bg-[#d4af37] px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#04070c] transition hover:bg-[#e8c97a]"
                >
                  View Projects
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="font-eyebrow inline-flex items-center gap-2 rounded-full border border-[#f3efe6]/25 px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#f3efe6] transition hover:border-[#d4af37] hover:text-[#d4af37]"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="font-eyebrow inline-flex items-center gap-2 rounded-full border border-[#f3efe6]/25 px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#f3efe6] transition hover:border-[#d4af37] hover:text-[#d4af37]"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Interactive Mini Reconciliation Demo */}
            <div className="lg:col-span-6">
              <MiniReconciliationDemo />
            </div>
          </div>

          <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between pt-8">
            <span className="font-eyebrow text-xs uppercase tracking-[0.2em] text-[#f3efe6]/55">
              {PROFILE.availability}
            </span>
            <a
              href="#metrics"
              className="font-eyebrow animate-bob inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#d4af37]"
            >
              Scroll <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        {/* 2. Count-Up Metrics Band */}
        <section id="metrics" className="border-y border-[#f3efe6]/10 bg-[#04070c] py-20 px-6 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {HIGHLIGHTS.map((item) => (
                <div key={item.label} className="border-l border-[#d4af37]/35 pl-6">
                  <p className="font-display text-5xl font-light text-[#e8c97a]">
                    <CountUpStat value={item.value} />
                  </p>
                  <p className="font-eyebrow mt-3 text-xs uppercase tracking-[0.18em] text-[#f3efe6]">
                    {item.label}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#f3efe6]/65">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Projects (Horizontal Scroll Reel on Desktop, Vertical on Mobile) */}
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
              <div className="w-[28vw] shrink-0 pr-6">
                <Eyebrow>Selected Works</Eyebrow>
                <h2 className="font-display mt-4 text-5xl font-light leading-[1.04] text-[#f3efe6]">
                  Projects
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#f3efe6]/70">
                  Scroll to explore production reconciliation suites, real-time order sync monitors, synthetic BI pipelines, and full-stack web apps.
                </p>
              </div>

              {PROJECTS.map((project, idx) => (
                <div
                  key={project.id}
                  className="group relative flex h-[74vh] w-[44vw] shrink-0 flex-col justify-between overflow-hidden rounded-sm border border-[#f3efe6]/12 bg-[#060d18]"
                >
                  {project.image ? (
                    <ClipRevealMedia
                      src={project.image}
                      alt={project.title}
                      className="h-[46%] w-full border-b border-[#f3efe6]/10"
                    />
                  ) : (
                    <div className="flex h-[46%] w-full flex-col justify-end border-b border-[#f3efe6]/10 bg-gradient-to-br from-[#122348] via-[#091224] to-[#04070c] p-8">
                      <span className="font-eyebrow text-xs uppercase tracking-[0.22em] text-[#d4af37]">
                        Live Production Deployment
                      </span>
                      <p className="font-display mt-2 text-4xl font-light text-[#f3efe6]">
                        Crave Corner · MERN
                      </p>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="font-eyebrow text-xs uppercase tracking-[0.2em] text-[#d4af37]">
                        0{idx + 1} · {project.badge}
                      </span>
                      <h3 className="font-display mt-1.5 text-3xl font-light text-[#f3efe6]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#f3efe6]/75">
                        {project.summary}
                      </p>

                      {/* All 3 Metrics Displayed */}
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.metrics.map((m) => (
                          <span
                            key={m}
                            className="rounded-sm border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#f3efe6]/10 pt-3.5">
                      <div className="flex flex-wrap gap-2">
                        {project.stack.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="font-eyebrow text-[11px] uppercase tracking-[0.14em] text-[#f3efe6]/60"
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
                          className="font-eyebrow inline-flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-[#d4af37] hover:underline"
                        >
                          Code <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-eyebrow inline-flex items-center gap-1 rounded-full bg-[#d4af37] px-3 py-1 text-xs font-medium uppercase tracking-[0.15em] text-[#04070c]"
                          >
                            Live <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Mobile/Tablet Vertical Project Cards */}
            <div className="space-y-8 px-6 py-16 lg:hidden">
              <Eyebrow>Selected Works</Eyebrow>
              <h2 className="font-display text-4xl font-light text-[#f3efe6]">Projects</h2>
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
                      <span className="font-eyebrow text-xs uppercase tracking-[0.18em] text-[#d4af37]">
                        0{idx + 1} · {project.badge}
                      </span>
                      <h3 className="font-display mt-2 text-2xl font-light text-[#f3efe6]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#f3efe6]/75">
                        {project.summary}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.metrics.map((m) => (
                          <span
                            key={m}
                            className="rounded-sm border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                      <div className="mt-4 flex gap-3">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-eyebrow inline-flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-[#d4af37]"
                        >
                          Source Code <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-eyebrow inline-flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-[#f3efe6]"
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
        <section id="pipeline" ref={chapterRef} className="relative bg-[#04070c] py-20 lg:h-[240vh] lg:py-0">
          <div className="mx-auto max-w-7xl px-6 lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:gap-16 lg:px-10">
            <div className="hidden lg:block lg:w-1/2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={PIPELINE_STAGES[activeChapter].step}
                  initial={{ opacity: 0.4, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0.4, y: -6 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                  className="relative flex h-[420px] flex-col justify-between overflow-hidden rounded-sm border border-[#d4af37]/25 bg-gradient-to-br from-[#0a1628] via-[#060d18] to-[#04070c] p-10"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-eyebrow text-xs uppercase tracking-[0.22em] text-[#d4af37]">
                      Stage {PIPELINE_STAGES[activeChapter].step}
                    </span>
                    <span className="font-display text-5xl font-light text-[#d4af37]/30">
                      {PIPELINE_STAGES[activeChapter].step}
                    </span>
                  </div>

                  <div>
                    <p className="font-eyebrow text-xs uppercase tracking-[0.2em] text-[#e8c97a]">
                      {PIPELINE_STAGES[activeChapter].subtitle}
                    </p>
                    <h3 className="font-display mt-3 text-4xl font-light text-[#f3efe6]">
                      {PIPELINE_STAGES[activeChapter].title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#f3efe6]/75">
                      {PIPELINE_STAGES[activeChapter].detail}
                    </p>
                  </div>

                  <div className="h-px w-full bg-gradient-to-r from-[#d4af37]/60 via-[#d4af37]/15 to-transparent" />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:w-1/2">
              <Eyebrow>ETL &amp; Reconciliation Flow</Eyebrow>
              <h2 className="font-display mt-4 text-4xl font-light text-[#f3efe6] sm:text-5xl">
                From Raw Feeds to Audit-Ready Books
              </h2>

              <div className="mt-10 space-y-5">
                {PIPELINE_STAGES.map((stage, idx) => {
                  const isActive = activeChapter === idx;
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      onClick={() => setActiveChapter(idx)}
                      className={`group block w-full border-b border-[#f3efe6]/10 pb-5 text-left transition-opacity duration-200 ${
                        isActive ? "opacity-100" : "opacity-55 hover:opacity-85"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        {isActive && (
                          <motion.span layoutId="chapter-dash" className="h-px w-7 bg-[#d4af37]" />
                        )}
                        <span className="font-eyebrow text-xs uppercase tracking-[0.2em] text-[#d4af37]">
                          {stage.step}
                        </span>
                        <h3 className="font-display text-2xl font-light text-[#f3efe6] sm:text-3xl">
                          {stage.title}
                        </h3>
                      </div>
                      {isActive && (
                        <p className="mt-2 pl-12 text-xs leading-relaxed text-[#f3efe6]/75">
                          {stage.subtitle} — {stage.detail}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Experience & Skills */}
        <section id="experience" className="border-t border-[#f3efe6]/10 bg-[#060d18] py-24 px-6 lg:px-10">
          <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow>Career</Eyebrow>
              <h2 className="font-display mt-4 text-4xl font-light text-[#f3efe6] sm:text-5xl">
                Experience
              </h2>

              <div className="mt-10 space-y-8 border-l border-[#d4af37]/25 pl-7">
                {EXPERIENCE.map((exp) => (
                  <div key={`${exp.company}-${exp.period}`} className="relative">
                    <span className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full border border-[#060d18] bg-[#d4af37]" />
                    <span className="font-eyebrow text-xs uppercase tracking-[0.2em] text-[#d4af37]">
                      {exp.period}
                    </span>
                    <h3 className="font-display mt-1 text-2xl font-light text-[#f3efe6]">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-[#e8c97a]/90">{exp.company}</p>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#f3efe6]/70 sm:text-sm">
                      {exp.points.map((pt, i) => (
                        <li key={i} className="flex gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#d4af37]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills Workbook */}
            <div id="skills" className="space-y-10 lg:col-span-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1">
                  <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="font-eyebrow text-xs uppercase tracking-[0.2em] text-emerald-300">
                    Technical Stack
                  </span>
                </div>
                <h2 className="font-display mt-4 text-4xl font-light text-[#f3efe6]">Skills</h2>

                <div className="mt-6 overflow-hidden rounded-sm border border-emerald-500/30 bg-[#04070c]">
                  <div className="flex items-center gap-3 border-b border-emerald-500/20 bg-emerald-950/30 px-4 py-2.5 font-mono text-xs">
                    <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-bold text-emerald-300">
                      fx
                    </span>
                    <span className="truncate text-emerald-100/85">
                      =FILTER(SKILLS_MATRIX, CATEGORY=&quot;{activeXlCol}&quot;)
                    </span>
                  </div>

                  <div className="flex flex-wrap border-b border-[#f3efe6]/10 bg-[#070d16] font-mono text-xs">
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
                          {colLetter}: {col === "ALL" ? "All" : col}
                        </button>
                      );
                    })}
                  </div>

                  <div className="divide-y divide-[#f3efe6]/10">
                    {visibleSkillGroups.map((group, rowIdx) => (
                      <div key={group.title} className="grid grid-cols-12">
                        <div className="col-span-1 flex items-center justify-center border-r border-[#f3efe6]/10 bg-[#070d16] py-4 font-mono text-xs text-emerald-400/75">
                          {rowIdx + 1}
                        </div>
                        <div className="col-span-11 p-4">
                          <p className="font-eyebrow text-xs uppercase tracking-[0.18em] text-emerald-300">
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
                </div>
              </div>

              <div>
                <h3 className="font-display text-2xl font-light text-[#f3efe6]">
                  Education &amp; Certificates
                </h3>
                <div className="mt-4 space-y-3">
                  {CREDENTIALS.map((cred) => (
                    <div
                      key={cred.title}
                      className="flex items-start justify-between gap-4 border-b border-[#f3efe6]/10 pb-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#f3efe6]">{cred.title}</p>
                        <p className="mt-0.5 text-xs text-[#f3efe6]/60">{cred.org}</p>
                      </div>
                      <span className="font-eyebrow shrink-0 text-xs uppercase tracking-[0.16em] text-[#d4af37]">
                        {cred.meta}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Contact Section */}
        <section
          id="contact"
          className="relative flex min-h-[65vh] flex-col items-center justify-center overflow-hidden border-t border-[#f3efe6]/10 bg-[#04070c] px-6 py-24 text-center"
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d4af37]/10 blur-[140px]" />
          </div>

          <div className="relative z-10 max-w-2xl">
            <div className="flex justify-center">
              <Eyebrow>Let&apos;s Connect</Eyebrow>
            </div>
            <h2 className="font-display mt-6 text-4xl font-light leading-tight text-[#f3efe6] sm:text-6xl">
              Ready to Build Reliable Data Systems.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#f3efe6]/70 sm:text-base">
              Open to Data Analyst roles focused on SQL, Python ETL, Power BI, and financial reconciliation.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-[#f3efe6]/75">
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
                className="font-eyebrow inline-flex items-center gap-2 rounded-full bg-[#d4af37] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#04070c] transition hover:bg-[#e8c97a]"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "Email Copied" : PROFILE.email}
              </button>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-eyebrow inline-flex items-center gap-2 rounded-full border border-[#f3efe6]/25 px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-[#f3efe6] transition hover:border-[#d4af37] hover:text-[#d4af37]"
              >
                <Mail className="h-4 w-4" />
                Send Email
              </a>
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                className="font-eyebrow inline-flex items-center gap-2 rounded-full border border-[#f3efe6]/25 px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-[#f3efe6] transition hover:border-[#d4af37] hover:text-[#d4af37]"
              >
                <FileText className="h-4 w-4" />
                Resume PDF
              </a>
            </div>
          </div>
        </section>

        {/* Clean Footer */}
        <footer className="border-t border-[#f3efe6]/10 bg-[#04070c] py-10 px-6 text-center">
          <p className="font-display text-lg font-light tracking-[0.28em] text-[#f3efe6]/85 uppercase">
            Jeevanantham R
          </p>
          <p className="font-eyebrow mt-3 text-xs uppercase tracking-[0.2em] text-[#f3efe6]/50">
            © {new Date().getFullYear()} Jeevanantham R · Bengaluru, India
          </p>
        </footer>
      </div>
    </MotionConfig>
  );
}
