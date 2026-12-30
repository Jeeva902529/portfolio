import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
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
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "./data/portfolioData";
import { Eyebrow } from "./components/MotionPrimitives";
import { ScrollCanvasHero } from "./components/ScrollCanvasHero";
import { ScrollPipelineCanvas } from "./components/ScrollPipelineCanvas";
import { MiniReconciliationDemo } from "./components/MiniReconciliationDemo";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [headerSolid, setHeaderSolid] = useState(false);
  const [activeXlCol, setActiveXlCol] = useState("ALL");
  const [copied, setCopied] = useState(false);

  const projectsSectionRef = useRef(null);
  const projectsTrackRef = useRef(null);
  const projectsCanvasRef = useRef(null);
  const expSectionRef = useRef(null);
  const expBeamRef = useRef(null);
  const expCardRefs = useRef([]);
  const xlBoxRef = useRef(null);
  const contactSectionRef = useRef(null);
  const contactCardRef = useRef(null);
  const contactGlowRef = useRef(null);
  const contactLineRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setHeaderSolid(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Desktop pinned horizontal strip + themed background canvas video animation for "Selected projects"
  useEffect(() => {
    const section = projectsSectionRef.current;
    const track = projectsTrackRef.current;
    const canvas = projectsCanvasRef.current;
    const pCtx = canvas?.getContext("2d");
    if (!section || !track) return;

    const totalFrames = 60;
    const isMobile = window.innerWidth < 768;
    const frameIndices = isMobile
      ? Array.from({ length: totalFrames / 2 }, (_, i) => i * 2 + 1)
      : Array.from({ length: totalFrames }, (_, i) => i + 1);
    const images = new Array(frameIndices.length);
    let currentFrame = 0;

    const drawProjectFrame = (pos) => {
      if (!canvas || !pCtx) return;
      const img = images[pos];
      if (!img || !img.complete || img.naturalWidth === 0) return;
      const cw = canvas.width;
      const ch = canvas.height;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      pCtx.clearRect(0, 0, cw, ch);
      pCtx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    };

    const resizeProjectCanvas = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(section.clientWidth * dpr);
      canvas.height = Math.floor(section.clientHeight * dpr);
      drawProjectFrame(currentFrame);
    };

    frameIndices.forEach((fNum, idx) => {
      const img = new Image();
      img.src = `/project-frames/frame-${String(fNum).padStart(4, "0")}.webp`;
      img.onload = () => {
        if (idx === currentFrame || (idx === 0 && currentFrame === 0)) {
          drawProjectFrame(currentFrame);
        }
      };
      images[idx] = img;
    });

    resizeProjectCanvas();
    window.addEventListener("resize", resizeProjectCanvas);

    const mq = window.matchMedia("(min-width: 1024px)");
    const ctx = gsap.context(() => {
      if (mq.matches) {
        const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);

        gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${getScrollAmount()}`,
            pin: true,
            scrub: 0.5,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const nextIdx = Math.min(
                frameIndices.length - 1,
                Math.max(0, Math.round(self.progress * (frameIndices.length - 1)))
              );
              if (nextIdx !== currentFrame) {
                currentFrame = nextIdx;
                drawProjectFrame(currentFrame);
              }
            },
          },
        });
      } else {
        ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            const nextIdx = Math.min(
              frameIndices.length - 1,
              Math.max(0, Math.round(self.progress * (frameIndices.length - 1)))
            );
            if (nextIdx !== currentFrame) {
              currentFrame = nextIdx;
              drawProjectFrame(currentFrame);
            }
          },
        });
      }
    }, section);

    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("resize", resizeProjectCanvas);
      ctx.revert();
    };
  }, []);

  // Scroll-scrubbed Experience timeline & XL Skills workbook animation
  useEffect(() => {
    const section = expSectionRef.current;
    const beam = expBeamRef.current;
    const cards = expCardRefs.current.filter(Boolean);
    const xlBox = xlBoxRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (beam) {
        gsap.fromTo(
          beam,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              end: "bottom 65%",
              scrub: 0.5,
            },
          }
        );
      }

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 24, borderColor: "rgba(243, 239, 230, 0.1)" },
          {
            y: 0,
            borderColor: "rgba(212, 175, 55, 0.45)",
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "top 55%",
              scrub: 0.4,
            },
          }
        );
      });

      if (xlBox) {
        gsap.fromTo(
          xlBox,
          { clipPath: "inset(8% 4% 8% 4%)", scale: 0.96 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: xlBox,
              start: "top 85%",
              end: "top 45%",
              scrub: 0.5,
            },
          }
        );
      }
    }, section);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  // Scroll-scrubbed Contact section animation
  useEffect(() => {
    const section = contactSectionRef.current;
    const card = contactCardRef.current;
    const glow = contactGlowRef.current;
    const line = contactLineRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          end: "center 60%",
          scrub: 0.5,
        },
      });

      if (glow) {
        tl.fromTo(glow, { scale: 0.7, opacity: 0.2 }, { scale: 1.08, opacity: 0.9, ease: "none" }, 0);
      }
      if (line) {
        tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
      }
      if (card) {
        tl.fromTo(
          card,
          { y: 28, borderColor: "rgba(243, 239, 230, 0.1)" },
          { y: 0, borderColor: "rgba(212, 175, 55, 0.45)", ease: "power2.out" },
          0
        );
      }
    }, section);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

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
        {/* Header */}
        <header
          className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
            headerSolid
              ? "border-b border-[#f3efe6]/10 bg-[#060d18]/90 backdrop-blur-md"
              : "border-b border-transparent bg-transparent"
          }`}
        >
          <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-10">
            <a
              href="#top"
              className="font-display text-base font-light tracking-[0.12em] text-[#f3efe6] uppercase sm:text-xl sm:tracking-[0.18em]"
            >
              Jeevanantham
            </a>

            <nav className="hidden items-center gap-7 md:flex">
              {[
                { label: "Demo", href: "#demo" },
                { label: "Projects", href: "#projects" },
                { label: "Pipeline", href: "#pipeline" },
                { label: "Experience", href: "#experience" },
                { label: "Skills", href: "#skills" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-eyebrow text-xs uppercase tracking-[0.16em] text-[#f3efe6]/80 transition-colors hover:text-[#d4af37]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                className="font-eyebrow inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/50 px-4 py-2 text-xs uppercase tracking-[0.14em] text-[#d4af37] transition hover:bg-[#d4af37] hover:text-[#04070c]"
              >
                <FileText className="h-3.5 w-3.5" />
                Resume
              </a>
              <a
                href="#contact"
                className="font-eyebrow rounded-full bg-[#d4af37] px-5 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#04070c] transition hover:bg-[#e8c97a]"
              >
                Connect
              </a>
            </nav>

            {/* Mobile Header Buttons */}
            <div className="flex items-center gap-2 md:hidden">
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                className="font-eyebrow inline-flex items-center gap-1 rounded-full border border-[#d4af37]/50 px-3 py-1.5 text-xs uppercase tracking-[0.12em] text-[#d4af37]"
              >
                <FileText className="h-3.5 w-3.5" />
                Resume
              </a>
              <a
                href="#contact"
                className="font-eyebrow rounded-full bg-[#d4af37] px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#04070c]"
              >
                Connect
              </a>
            </div>
          </div>
        </header>

        {/* STEP 2: 350vh Scroll-Driven Canvas Hero */}
        <ScrollCanvasHero />

        {/* STEP 3.1: Reconciliation Demo */}
        <section id="demo" className="border-t border-[#f3efe6]/10 bg-[#060d18] py-20 px-5 sm:px-6 lg:px-10">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <Eyebrow>Interactive Demo</Eyebrow>
              <h2 className="font-display mt-4 text-4xl font-light text-[#f3efe6] sm:text-5xl">
                Automated <span className="italic text-[#e8c97a]">Reconciliation</span>
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#f3efe6]/75 sm:text-base">
                Test the core logic behind my marketplace pipelines: compare Amazon settlement
                amounts against NetSuite ERP records to flag variances over $0.01 and missing
                orders.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="font-eyebrow inline-flex items-center gap-2 rounded-full border border-[#f3efe6]/25 px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#f3efe6] transition hover:border-[#d4af37] hover:text-[#d4af37]"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="font-eyebrow inline-flex items-center gap-2 rounded-full border border-[#f3efe6]/25 px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#f3efe6] transition hover:border-[#d4af37] hover:text-[#d4af37]"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <MiniReconciliationDemo />
            </div>
          </div>
        </section>

        {/* STEP 3.2: Stats (2x2 on mobile, 4 across on desktop) */}
        <section id="metrics" className="border-y border-[#f3efe6]/10 bg-[#04070c] py-16 px-5 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
              {HIGHLIGHTS.map((item) => (
                <div key={item.label} className="border-l border-[#d4af37]/35 pl-4 sm:pl-6">
                  <p className="font-display text-3xl font-light text-[#e8c97a] sm:text-5xl">
                    {item.value}
                  </p>
                  <p className="font-eyebrow mt-2 text-xs uppercase tracking-[0.14em] text-[#f3efe6]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#f3efe6]/70">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STEP 3.3: Selected projects (Pinned Horizontal Strip + Themed Scroll-Scrubbed Canvas Video) */}
        <section
          id="projects"
          ref={projectsSectionRef}
          className="relative overflow-hidden bg-[#060d18] py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-12"
        >
          {/* Theme-colored scroll-scrubbed video canvas */}
          <canvas
            ref={projectsCanvasRef}
            className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-10">
            <Eyebrow>Work</Eyebrow>
            <h2 className="font-display mt-3 text-4xl font-light text-[#f3efe6] sm:text-5xl">
              Selected <span className="italic text-[#e8c97a]">projects</span>
            </h2>
          </div>

          {/* Horizontal Scroll Track on Desktop, Vertical Stack on Mobile */}
          <div
            ref={projectsTrackRef}
            className="relative z-10 mt-8 flex flex-col gap-6 px-5 sm:px-6 lg:flex-row lg:gap-8 lg:px-10 lg:will-change-transform"
          >
            {PROJECTS.map((project, idx) => (
              <article
                key={project.id}
                className="group flex w-full shrink-0 flex-col overflow-hidden rounded-sm border border-[#f3efe6]/14 bg-[#04070c]/95 backdrop-blur-sm transition-all duration-300 hover:border-[#d4af37]/60 hover:shadow-[0_0_32px_rgba(212,175,55,0.12)] lg:w-[46vw] lg:max-w-[600px]"
              >
                {project.image ? (
                  <div className="aspect-[16/9] overflow-hidden border-b border-[#f3efe6]/10 bg-slate-950">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[16/9] flex-col justify-end border-b border-[#f3efe6]/10 bg-gradient-to-br from-[#122348] via-[#091224] to-[#04070c] p-6">
                    <span className="font-eyebrow text-xs uppercase tracking-[0.16em] text-[#d4af37]">
                      Live Production Deployment
                    </span>
                    <p className="font-display mt-2 text-3xl font-light text-[#f3efe6]">
                      Crave Corner · MERN
                    </p>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="font-eyebrow text-xs uppercase tracking-[0.15em] text-[#d4af37]">
                      0{idx + 1} · {project.badge}
                    </span>
                    <h3 className="font-display mt-2 text-3xl font-light text-[#f3efe6]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#f3efe6]/75">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.metrics.map((m) => (
                        <span
                          key={m}
                          className="rounded-sm border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300"
                        >
                          {m}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.stack.map((t) => (
                        <span
                          key={t}
                          className="font-eyebrow border border-[#f3efe6]/10 px-2.5 py-0.5 text-xs text-[#f3efe6]/70"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-4 border-t border-[#f3efe6]/10 pt-4">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-eyebrow inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] text-[#d4af37] hover:underline"
                    >
                      Source Code <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-eyebrow inline-flex items-center gap-1 rounded-full bg-[#d4af37] px-3.5 py-1 text-xs font-medium uppercase tracking-[0.14em] text-[#04070c]"
                      >
                        Live App <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* STEP 3.4: Scroll-Scrubbed ERP/ETL Video Canvas after Selected projects */}
        <ScrollPipelineCanvas />

        {/* STEP 3.5: Experience and Skills (Scroll-scrubbed timeline + animated XL workbook) */}
        <section
          id="experience"
          ref={expSectionRef}
          className="border-t border-[#f3efe6]/10 bg-[#060d18] py-20 px-5 sm:px-6 lg:px-10"
        >
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <Eyebrow>Career</Eyebrow>
              <h2 className="font-display mt-4 text-4xl font-light text-[#f3efe6] sm:text-5xl">
                Experience
              </h2>

              <div className="relative mt-10 space-y-6 pl-7">
                {/* Base & Scrubbed Vertical Gold Timeline Line */}
                <div className="absolute left-0 top-2 bottom-2 w-px bg-[#f3efe6]/12" />
                <div
                  ref={expBeamRef}
                  className="absolute left-0 top-2 bottom-2 w-[2px] origin-top bg-gradient-to-b from-[#d4af37] via-[#e8c97a] to-emerald-400"
                />

                {EXPERIENCE.map((exp, idx) => (
                  <div
                    key={`${exp.company}-${exp.period}`}
                    ref={(el) => {
                      expCardRefs.current[idx] = el;
                    }}
                    className="relative rounded-sm border border-[#f3efe6]/10 bg-[#04070c]/75 p-5 transition-colors"
                  >
                    <span className="absolute -left-[33px] top-6 h-3 w-3 rounded-full border-2 border-[#060d18] bg-[#d4af37] shadow-[0_0_12px_rgba(212,175,55,0.6)]" />
                    <span className="font-eyebrow text-xs uppercase tracking-[0.16em] text-[#d4af37]">
                      {exp.period}
                    </span>
                    <h3 className="font-display mt-1 text-2xl font-light text-[#f3efe6]">
                      {exp.role}
                    </h3>
                    <p className="text-[15px] text-[#e8c97a]/90">{exp.company}</p>
                    <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-[#f3efe6]/75">
                      {exp.points.map((pt, i) => (
                        <li key={i} className="flex gap-2.5">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4af37]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div id="skills" className="min-w-0 space-y-10 lg:col-span-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1">
                  <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="font-eyebrow text-xs uppercase tracking-[0.16em] text-emerald-300">
                    Technical Stack
                  </span>
                </div>
                <h2 className="font-display mt-4 text-4xl font-light text-[#f3efe6]">Skills</h2>

                <div
                  ref={xlBoxRef}
                  className="mt-6 overflow-hidden rounded-sm border border-emerald-500/30 bg-[#04070c]"
                >
                  <div className="flex items-center gap-3 border-b border-emerald-500/20 bg-emerald-950/30 px-4 py-2.5 font-mono text-xs">
                    <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-bold text-emerald-300">
                      fx
                    </span>
                    <span className="truncate text-emerald-100/85">
                      =FILTER(SKILLS_MATRIX, CATEGORY=&quot;{activeXlCol}&quot;)
                    </span>
                  </div>

                  <div className="flex flex-nowrap overflow-x-auto border-b border-[#f3efe6]/10 bg-[#070d16] font-mono text-xs">
                    {["ALL", ...SKILL_GROUPS.map((g) => g.title)].map((col, idx) => {
                      const active = activeXlCol === col;
                      const colLetter = idx === 0 ? "★" : String.fromCharCode(64 + idx);
                      return (
                        <button
                          key={col}
                          type="button"
                          onClick={() => setActiveXlCol(col)}
                          className={`relative shrink-0 whitespace-nowrap border-r border-[#f3efe6]/10 px-3.5 py-2.5 transition-colors ${
                            active
                              ? "font-semibold text-emerald-300"
                              : "text-slate-300 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="xl-active-tab"
                              transition={{ type: "spring", stiffness: 380, damping: 32 }}
                              className="absolute inset-0 bg-emerald-500/20"
                            />
                          )}
                          <span className="relative z-10">
                            {colLetter}: {col === "ALL" ? "All" : col}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeXlCol}
                      initial={{ opacity: 0.4, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0.4, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="divide-y divide-[#f3efe6]/10"
                    >
                      {visibleSkillGroups.map((group, rowIdx) => (
                        <div key={group.title} className="grid grid-cols-12">
                          <div className="col-span-1 flex items-center justify-center border-r border-[#f3efe6]/10 bg-[#070d16] py-4 font-mono text-xs text-emerald-400/75">
                            {rowIdx + 1}
                          </div>
                          <div className="col-span-11 p-4">
                            <p className="font-eyebrow text-xs uppercase tracking-[0.15em] text-emerald-300">
                              {group.title}
                            </p>
                            <div className="mt-2.5 flex flex-wrap gap-2">
                              {group.items.map((skill) => (
                                <motion.span
                                  key={skill}
                                  whileHover={{ y: -2, borderColor: "rgba(52, 211, 153, 0.8)" }}
                                  className="border border-emerald-500/25 bg-emerald-500/5 px-2.5 py-1 font-mono text-xs text-[#f3efe6]/90 transition-colors hover:bg-emerald-500/15"
                                >
                                  {skill}
                                </motion.span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div>
                <h3 className="font-display text-2xl font-light text-[#f3efe6]">
                  Education &amp; Certifications
                </h3>
                <div className="mt-4 space-y-3">
                  {CREDENTIALS.map((cred) => (
                    <div
                      key={cred.title}
                      className="flex items-start justify-between gap-4 border-b border-[#f3efe6]/10 pb-3"
                    >
                      <div>
                        <p className="text-[15px] font-medium text-[#f3efe6]">{cred.title}</p>
                        <p className="mt-0.5 text-xs text-[#f3efe6]/65">{cred.org}</p>
                      </div>
                      <span className="font-eyebrow shrink-0 text-xs uppercase tracking-[0.14em] text-[#d4af37]">
                        {cred.meta}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          ref={contactSectionRef}
          className="relative flex flex-col items-center justify-center overflow-hidden border-t border-[#f3efe6]/10 bg-[#04070c] px-5 py-24 text-center sm:px-6"
        >
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div
              ref={contactGlowRef}
              className="h-[420px] w-[420px] rounded-full bg-[#d4af37]/12 blur-[140px]"
            />
          </div>

          <div
            ref={contactCardRef}
            className="relative z-10 w-full max-w-3xl rounded-sm border border-[#f3efe6]/10 bg-[#060d18]/70 px-6 py-12 backdrop-blur-md sm:px-12"
          >
            <div
              ref={contactLineRef}
              className="mx-auto mb-8 h-[2px] w-32 origin-center bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"
            />
            <div className="flex justify-center">
              <Eyebrow>Contact</Eyebrow>
            </div>
            <h2 className="font-display mt-5 text-4xl font-light leading-tight text-[#f3efe6] sm:text-5xl">
              Ready to Build <span className="italic text-[#e8c97a]">Reliable</span> Data Systems.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#f3efe6]/75 sm:text-base">
              {PROFILE.availability}.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-[#f3efe6]/75">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#d4af37]" />
                {PROFILE.location}
              </span>
              <a
                href={`tel:${PROFILE.phone}`}
                className="inline-flex items-center gap-1.5 hover:text-[#d4af37]"
              >
                <Phone className="h-3.5 w-3.5 text-[#d4af37]" />
                {PROFILE.phone}
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={copyEmail}
                className="font-eyebrow inline-flex items-center gap-2 rounded-full bg-[#d4af37] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#04070c] transition hover:bg-[#e8c97a]"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "Email Copied" : PROFILE.email}
              </motion.button>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={`mailto:${PROFILE.email}`}
                className="font-eyebrow inline-flex items-center gap-2 rounded-full border border-[#f3efe6]/25 px-5 py-3 text-xs uppercase tracking-[0.15em] text-[#f3efe6] transition hover:border-[#d4af37] hover:text-[#d4af37]"
              >
                <Mail className="h-4 w-4" />
                Send Email
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                className="font-eyebrow inline-flex items-center gap-2 rounded-full border border-[#f3efe6]/25 px-5 py-3 text-xs uppercase tracking-[0.15em] text-[#f3efe6] transition hover:border-[#d4af37] hover:text-[#d4af37]"
              >
                <FileText className="h-4 w-4" />
                Resume PDF
              </motion.a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-[#f3efe6]/10 bg-[#04070c] py-8 px-6 text-center">
          <p className="font-eyebrow text-xs text-[#f3efe6]/60">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
        </footer>
      </div>
    </MotionConfig>
  );
}
