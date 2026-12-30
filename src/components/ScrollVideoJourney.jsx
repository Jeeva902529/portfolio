import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  ArrowDown,
  ArrowUpRight,
  BarChart3,
  Code2,
  Database,
  FileSpreadsheet,
  FileText,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { PROFILE, PROJECTS } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

/*
 * Google Flow Video Scrubbing Guide:
 * Export your stitched 3-shot Google Flow film (Excel -> SQL/Python -> Power BI)
 * and convert it to an all-intra frame MP4 so forward & reverse scrubbing never lags:
 *
 *   ffmpeg -i flow-export.mp4 -c:v libx264 -g 1 -crf 20 -pix_fmt yuv420p -movflags +faststart public/data-journey.mp4
 *
 * Drop the resulting file at: jeeva-portfolio/public/data-journey.mp4
 */

function opacityRange(p, inStart, inEnd, outStart, outEnd) {
  if (p <= inStart || p >= outEnd) return 0;
  if (p >= inEnd && p <= outStart) return 1;
  if (p < inEnd) return (p - inStart) / (inEnd - inStart);
  return (outEnd - p) / (outEnd - outStart);
}

export function ScrollVideoJourney() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [hasVideo, setHasVideo] = useState(false);

  useEffect(() => {
    // Initialize Lenis smooth scroll synced with GSAP ScrollTrigger
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        onUpdate: (self) => {
          setProgress(self.progress);
          const vid = videoRef.current;
          if (vid && Number.isFinite(vid.duration) && vid.duration > 0) {
            vid.currentTime = self.progress * vid.duration;
          }
        },
      });
    }, containerRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  // Synchronized overlay opacities
  const heroOpacity = progress < 0.14 ? 1 : Math.max(0, 1 - (progress - 0.14) / 0.07);
  const skillsOpacity = opacityRange(progress, 0.22, 0.28, 0.46, 0.52);
  const metricsOpacity = opacityRange(progress, 0.52, 0.58, 0.76, 0.82);
  const finaleOpacity = progress > 0.82 ? Math.min(1, (progress - 0.82) / 0.07) : 0;

  // Fallback 3-scene visual weights when /data-journey.mp4 is not yet added
  const excelSceneOpacity = Math.max(0, 1 - progress / 0.38);
  const sqlSceneOpacity = opacityRange(progress, 0.25, 0.38, 0.62, 0.75);
  const biSceneOpacity = progress > 0.65 ? Math.min(1, (progress - 0.65) / 0.18) : 0;

  return (
    <section
      id="journey"
      ref={containerRef}
      className="relative h-[500vh] bg-[#070B14]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Full-Screen Scrubbed Video Background (place public/data-journey.mp4) */}
        <video
          ref={videoRef}
          src="/data-journey.mp4"
          muted
          playsInline
          preload="auto"
          onLoadedMetadata={() => setHasVideo(true)}
          onError={() => setHasVideo(false)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            hasVideo ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        />

        {/* Procedural 3-Scene Fallback Backdrop (active until public/data-journey.mp4 is added) */}
        {!hasVideo && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#070B14]">
            {/* Scene 1 (0-35%): Glowing Emerald Excel / CSV Grid */}
            <div
              style={{
                opacity: excelSceneOpacity,
                transform: `scale(${1 + progress * 0.45})`,
              }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div
                className="h-[140%] w-[140%] origin-center"
                style={{
                  transform: "perspective(800px) rotateX(56deg)",
                  backgroundImage:
                    "linear-gradient(to right, rgba(16,185,129,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.22) 1px, transparent 1px)",
                  backgroundSize: "52px 34px",
                }}
              />
              <div className="absolute inset-0 bg-radial from-emerald-500/15 via-transparent to-[#070B14]" />
            </div>

            {/* Scene 2 (30-70%): SQL & Python Fiber-Optic Data Streams */}
            <div
              style={{
                opacity: sqlSceneOpacity,
                transform: `translateY(${(0.5 - progress) * 90}px)`,
              }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-6"
            >
              <div className="h-96 w-96 rounded-full bg-cyan-500/15 blur-[130px]" />
              <div className="absolute grid max-w-4xl grid-cols-1 gap-3 font-mono text-xs text-cyan-300/35 sm:grid-cols-2">
                <div className="rounded-lg border border-cyan-400/15 bg-cyan-950/20 p-4">
                  SELECT order_id, SUM(settlement_amt) FROM walmart_staging GROUP BY order_id;
                </div>
                <div className="rounded-lg border border-emerald-400/15 bg-emerald-950/20 p-4">
                  df_clean = pd.merge(amazon_uk, netsuite_gl, on=&quot;sku&quot;, how=&quot;outer&quot;)
                </div>
              </div>
            </div>

            {/* Scene 3 (65-100%): Holographic Power BI & NetSuite Studio */}
            <div
              style={{
                opacity: biSceneOpacity,
                transform: `scale(${0.92 + biSceneOpacity * 0.08})`,
              }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="h-[500px] w-[500px] rounded-full bg-amber-400/12 blur-[150px]" />
              <div className="absolute bottom-24 flex items-end gap-3 opacity-25">
                {[42, 68, 54, 88, 76, 112, 95].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${h * 1.4}px` }}
                    className="w-6 rounded-t-sm bg-gradient-to-t from-teal-500 to-amber-300"
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Dark Atmospheric Scrim */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070B14]/75 via-[#070B14]/45 to-[#070B14]/85" />

        {/* Scroll Progress HUD */}
        <div className="pointer-events-none absolute right-6 top-24 z-30 hidden items-center gap-3 sm:flex">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-slate-400">
            Workflow Scrub · {Math.round(progress * 100)}%
          </span>
          <div className="h-1 w-24 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-[#d4af37]"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
        </div>

        {/* OVERLAY 1 (0% - 20%): Hero */}
        <div
          style={{
            opacity: heroOpacity,
            transform: `translateY(${(1 - heroOpacity) * -28}px)`,
            pointerEvents: heroOpacity > 0.2 ? "auto" : "none",
          }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center transition-transform duration-150"
        >
          <span className="font-eyebrow inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-[11px] uppercase tracking-[0.3em] text-emerald-300 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            {PROFILE.location} · {PROFILE.availability}
          </span>
          <h1 className="font-display mt-6 text-5xl font-light tracking-tight text-[#f3efe6] sm:text-7xl lg:text-8xl">
            {PROFILE.name}
          </h1>
          <p className="font-eyebrow mt-3 text-sm uppercase tracking-[0.38em] text-[#d4af37] sm:text-base">
            {PROFILE.role} · ETL &amp; NetSuite Automation
          </p>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {PROFILE.tagline}
          </p>

          <div className="mt-10 flex flex-col items-center gap-2 text-[#d4af37]">
            <span className="font-eyebrow text-[10px] uppercase tracking-[0.35em]">
              Scroll to explore my workflow
            </span>
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </div>
        </div>

        {/* OVERLAY 2 (25% - 50%): Core Technical Skills Glassmorphism Cards */}
        <div
          style={{
            opacity: skillsOpacity,
            transform: `translateY(${(1 - skillsOpacity) * 24}px)`,
            pointerEvents: skillsOpacity > 0.2 ? "auto" : "none",
          }}
          className="absolute inset-0 z-20 mx-auto flex max-w-7xl flex-col justify-center px-6 lg:px-10"
        >
          <div className="mb-8 text-center">
            <span className="font-eyebrow text-[11px] uppercase tracking-[0.32em] text-cyan-300">
              Stage 02 · ETL &amp; Data Engineering
            </span>
            <h2 className="font-display mt-2 text-3xl font-light text-white sm:text-5xl">
              From Raw Feeds to Clean Pipelines
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-emerald-400/25 bg-slate-950/65 p-6 backdrop-blur-md">
              <FileSpreadsheet className="h-6 w-6 text-emerald-400" />
              <h3 className="mt-3 text-lg font-bold text-white">Excel &amp; Ingestion</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Automated CSV/XLSX parsing with PhpSpreadsheet, dynamic header normalization, and SKU/lot validation.
              </p>
            </div>
            <div className="rounded-2xl border border-cyan-400/25 bg-slate-950/65 p-6 backdrop-blur-md">
              <Database className="h-6 w-6 text-cyan-400" />
              <h3 className="mt-3 text-lg font-bold text-white">SQL &amp; Stored Procedures</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                MySQL &amp; MariaDB staging schemas (28-table &amp; 6-proc pipelines) catching missing orders and variances &gt; $0.01.
              </p>
            </div>
            <div className="rounded-2xl border border-[#d4af37]/30 bg-slate-950/65 p-6 backdrop-blur-md">
              <Code2 className="h-6 w-6 text-[#d4af37]" />
              <h3 className="mt-3 text-lg font-bold text-white">Python &amp; Automation</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Pandas ETL workflows, multilingual Shopee normalization (SG, MY, TH, PH), and Selenium FBA lookups.
              </p>
            </div>
          </div>
        </div>

        {/* OVERLAY 3 (55% - 80%): Career Impact Metric Callouts */}
        <div
          style={{
            opacity: metricsOpacity,
            transform: `translateY(${(1 - metricsOpacity) * 24}px)`,
            pointerEvents: metricsOpacity > 0.2 ? "auto" : "none",
          }}
          className="absolute inset-0 z-20 mx-auto flex max-w-6xl flex-col justify-center px-6 lg:px-10"
        >
          <div className="mb-8 text-center">
            <span className="font-eyebrow text-[11px] uppercase tracking-[0.32em] text-amber-300">
              Stage 03 · Production Impact
            </span>
            <h2 className="font-display mt-2 text-3xl font-light text-white sm:text-5xl">
              Verified Numbers at Enterprise Scale
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-slate-950/70 p-6 backdrop-blur-md">
              <p className="font-display text-4xl font-light text-[#d4af37] sm:text-5xl">50,000+</p>
              <p className="mt-2 text-sm font-semibold text-white">Daily Transactions into NetSuite</p>
              <p className="mt-1 text-xs text-slate-300">
                Maintained Python &amp; PHP pipelines syncing Amazon, Walmart, Target+, and Shopee settlements with monthly financial reconciliations.
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-slate-950/70 p-6 backdrop-blur-md">
              <p className="font-display text-4xl font-light text-emerald-300 sm:text-5xl">30+ Clients</p>
              <p className="mt-2 text-sm font-semibold text-white">Real-Time Target Plus Sync Monitor</p>
              <p className="mt-1 text-xs text-slate-300">
                Automated monitoring across 5,000–20,000 daily records, catching invalid tracking numbers, missing addresses, and sync mismatches.
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-slate-950/70 p-6 backdrop-blur-md">
              <p className="font-display text-4xl font-light text-cyan-300 sm:text-5xl">48K Net · 86.6% FBA</p>
              <p className="mt-2 text-sm font-semibold text-white">Power BI &amp; DAX Executive Reporting</p>
              <p className="mt-1 text-xs text-slate-300">
                Built multi-page BI dashboards tracking daily inventory lot quantities, item-level profit, and top-selling SKUs.
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-slate-950/70 p-6 backdrop-blur-md">
              <p className="font-display text-4xl font-light text-amber-300 sm:text-5xl">4 Markets</p>
              <p className="mt-2 text-sm font-semibold text-white">Multilingual Shopee ETL</p>
              <p className="mt-1 text-xs text-slate-300">
                Normalized Singapore, Malaysia, Thailand &amp; Philippines marketplace feeds into unified NetSuite ERP exports.
              </p>
            </div>
          </div>
        </div>

        {/* OVERLAY 4 (85% - 100%): Finale Projects + Resume & Links */}
        <div
          style={{
            opacity: finaleOpacity,
            transform: `translateY(${(1 - finaleOpacity) * 24}px)`,
            pointerEvents: finaleOpacity > 0.2 ? "auto" : "none",
          }}
          className="absolute inset-0 z-20 mx-auto flex max-w-6xl flex-col justify-center px-6 lg:px-10"
        >
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            <div>
              <span className="font-eyebrow text-[11px] uppercase tracking-[0.32em] text-[#d4af37]">
                Stage 04 · Executive Summary
              </span>
              <h2 className="font-display mt-1 text-3xl font-light text-white sm:text-4xl">
                Featured Systems &amp; Links
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                className="font-eyebrow inline-flex items-center gap-2 rounded-full bg-[#d4af37] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#070B14] transition hover:bg-[#e8c97a]"
              >
                <FileText className="h-3.5 w-3.5" />
                Resume PDF
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 bg-slate-950/60 p-2.5 text-white backdrop-blur-md transition hover:border-[#d4af37] hover:text-[#d4af37]"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 bg-slate-950/60 p-2.5 text-white backdrop-blur-md transition hover:border-[#d4af37] hover:text-[#d4af37]"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="rounded-full border border-white/20 bg-slate-950/60 p-2.5 text-white backdrop-blur-md transition hover:border-[#d4af37] hover:text-[#d4af37]"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROJECTS.map((proj) => (
              <a
                key={proj.id}
                href={proj.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border border-white/15 bg-slate-950/70 p-4 backdrop-blur-md transition hover:border-[#d4af37]/60"
              >
                <div className="flex items-center justify-between">
                  <BarChart3 className="h-4 w-4 text-[#d4af37]" />
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-[#d4af37]" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-white group-hover:text-[#d4af37]">
                  {proj.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-slate-300">{proj.summary}</p>
              </a>
            ))}
          </div>

          <div className="mt-6 text-center">
            <a
              href="#projects"
              className="font-eyebrow inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-slate-300 hover:text-[#d4af37]"
            >
              Continue to Full Portfolio &amp; Screenshots <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
