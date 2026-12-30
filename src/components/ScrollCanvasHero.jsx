import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 60;
const HEADLINES = [
  "Messy data",
  "Two systems",
  "Every row matched",
  "Numbers you can trust",
];

function frameUrl(index1Based) {
  return `/frames/frame-${String(index1Based).padStart(4, "0")}.webp`;
}

export function ScrollCanvasHero() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const isMobile = window.innerWidth < 768;
    const frameIndices = isMobile
      ? Array.from({ length: TOTAL_FRAMES / 2 }, (_, i) => i * 2 + 1)
      : Array.from({ length: TOTAL_FRAMES }, (_, i) => i + 1);

    const images = new Array(frameIndices.length);
    let currentFramePos = 0;

    const drawFrame = (pos) => {
      const img = images[pos];
      if (!img || !img.complete || img.naturalWidth === 0) return;
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2;

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      drawFrame(currentFramePos);
    };

    // Preload frames and draw frame 1 immediately when ready
    frameIndices.forEach((frameNum, idx) => {
      const img = new Image();
      img.src = frameUrl(frameNum);
      img.onload = () => {
        if (idx === currentFramePos || (idx === 0 && currentFramePos === 0)) {
          drawFrame(currentFramePos);
        }
      };
      images[idx] = img;
    });

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Lenis smooth scroll + GSAP ScrollTrigger scrub
    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
    });
    lenis.on("scroll", ScrollTrigger.update);

    const tickLenis = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickLenis);
    gsap.ticker.lagSmoothing(0);

    const gsapCtx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);
          const nextIdx = Math.min(
            frameIndices.length - 1,
            Math.max(0, Math.round(p * (frameIndices.length - 1)))
          );
          if (nextIdx !== currentFramePos) {
            currentFramePos = nextIdx;
            drawFrame(currentFramePos);
          }
        },
      });
    }, sectionRef);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      gsapCtx.revert();
      gsap.ticker.remove(tickLenis);
      lenis.destroy();
    };
  }, []);

  const activeHeadlineIdx = Math.min(3, Math.max(0, Math.floor(progress * 4)));

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[350vh] bg-[#04070c]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Full-Screen Scrubbed Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        />

        {/* Subtle Dark Scrim for Text Contrast */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#04070c]/75 via-[#04070c]/40 to-[#04070c]/85" />

        {/* Centered Hero Content (Visible from the start) */}
        <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-between px-5 pt-28 pb-10 text-center sm:px-6 lg:px-10">
          <div className="my-auto flex w-full flex-col items-center">
            <p className="font-eyebrow text-xs font-medium uppercase tracking-[0.18em] text-[#d4af37]">
              {PROFILE.name} · Data Analyst | ERP Analyst
            </p>

            {/* Sliding HTML Headlines */}
            <div className="relative mt-5 min-h-[110px] w-full overflow-hidden sm:min-h-[135px]">
              {HEADLINES.map((headline, idx) => {
                const isActive = idx === activeHeadlineIdx;
                const offset = idx < activeHeadlineIdx ? -100 : idx > activeHeadlineIdx ? 100 : 0;
                const words = headline.split(" ");
                const lastWord = words.pop();
                return (
                  <h1
                    key={headline}
                    style={{
                      transform: `translateY(${offset}%)`,
                      opacity: isActive ? 1 : 0,
                      transition:
                        "transform 400ms cubic-bezier(0.22, 1, 0.36, 1), opacity 280ms ease",
                    }}
                    className="font-display absolute inset-x-0 top-0 text-[clamp(2.5rem,6.5vw,5.4rem)] font-light leading-[1.02] tracking-tight text-[#f3efe6]"
                  >
                    {words.join(" ")}{" "}
                    <span className="italic text-[#e8c97a]">{lastWord}</span>
                  </h1>
                );
              })}
            </div>

            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[#f3efe6]/85 sm:text-base">
              {PROFILE.tagline}
            </p>

            {/* Resume & View Projects Buttons */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#projects"
                className="font-eyebrow inline-flex items-center gap-2 rounded-full bg-[#d4af37] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#04070c] transition hover:bg-[#e8c97a]"
              >
                View projects
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                className="font-eyebrow inline-flex items-center gap-2 rounded-full border border-[#d4af37]/55 bg-[#04070c]/60 px-5 py-3 text-xs uppercase tracking-[0.15em] text-[#d4af37] backdrop-blur-sm transition hover:bg-[#d4af37] hover:text-[#04070c]"
              >
                <FileText className="h-4 w-4" />
                Resume
              </a>
            </div>
          </div>

          {/* Bottom Scroll Progress Indicator */}
          <div className="flex w-full flex-wrap items-center justify-between gap-4">
            <span className="font-eyebrow text-xs uppercase tracking-[0.15em] text-[#f3efe6]/70">
              {PROFILE.availability}
            </span>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[#d4af37]">
                {Math.round(progress * 100)}%
              </span>
              <div className="h-1 w-24 overflow-hidden rounded-full bg-[#f3efe6]/15">
                <div
                  className="h-full bg-[#d4af37]"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
              <a
                href="#demo"
                className="font-eyebrow inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#d4af37]"
              >
                Scroll <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
