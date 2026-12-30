import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PIPELINE_STAGES } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 60;

function pipelineFrameUrl(index1Based) {
  return `/pipeline-frames/frame-${String(index1Based).padStart(4, "0")}.webp`;
}

export function ScrollPipelineCanvas() {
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

    frameIndices.forEach((frameNum, idx) => {
      const img = new Image();
      img.src = pipelineFrameUrl(frameNum);
      img.onload = () => {
        if (idx === currentFramePos || (idx === 0 && currentFramePos === 0)) {
          drawFrame(currentFramePos);
        }
      };
      images[idx] = img;
    });

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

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

    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      gsapCtx.revert();
    };
  }, []);

  const activeIdx = Math.min(
    PIPELINE_STAGES.length - 1,
    Math.max(0, Math.floor(progress * PIPELINE_STAGES.length))
  );
  const activeStage = PIPELINE_STAGES[activeIdx];

  return (
    <section
      id="pipeline"
      ref={sectionRef}
      className="relative h-[320vh] border-t border-[#f3efe6]/10 bg-[#04070c]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#04070c]/80 via-[#04070c]/35 to-[#04070c]/85" />

        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-between px-5 pt-24 pb-10 text-center sm:px-6 lg:px-10">
          <div className="flex flex-col items-center">
            <span className="font-eyebrow text-xs font-medium uppercase tracking-[0.18em] text-[#d4af37]">
              ETL &amp; Reconciliation Workflow · Stage {activeStage.step}
            </span>

            {/* Sliding Stage Headlines */}
            <div className="relative mt-4 min-h-[72px] w-full max-w-3xl overflow-hidden sm:min-h-[96px]">
              {PIPELINE_STAGES.map((stage, idx) => {
                const isActive = idx === activeIdx;
                const offset = idx < activeIdx ? -100 : idx > activeIdx ? 100 : 0;
                return (
                  <h2
                    key={stage.step}
                    style={{
                      transform: `translateY(${offset}%)`,
                      opacity: isActive ? 1 : 0,
                      transition:
                        "transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease",
                    }}
                    className="font-display absolute inset-x-0 top-0 text-[clamp(2.2rem,5vw,4.2rem)] font-light leading-[1.05] text-[#f3efe6]"
                  >
                    {stage.title}
                  </h2>
                );
              })}
            </div>

            <p className="font-eyebrow mt-2 text-xs uppercase tracking-[0.16em] text-[#e8c97a]">
              {activeStage.subtitle}
            </p>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#f3efe6]/80 sm:text-base">
              {activeStage.detail}
            </p>
          </div>

          {/* Bottom 4-Step Progress Strip */}
          <div className="grid w-full grid-cols-2 gap-3 text-left md:grid-cols-4">
            {PIPELINE_STAGES.map((stage, idx) => {
              const isActive = idx === activeIdx;
              const isDone = idx < activeIdx;
              return (
                <div
                  key={stage.step}
                  className={`rounded-sm border px-4 py-3 backdrop-blur-md transition-colors duration-200 ${
                    isActive
                      ? "border-[#d4af37] bg-[#060d18]/90"
                      : isDone
                      ? "border-emerald-400/40 bg-[#060d18]/75"
                      : "border-[#f3efe6]/12 bg-[#04070c]/70 opacity-65"
                  }`}
                >
                  <span
                    className={`font-eyebrow text-xs uppercase tracking-[0.16em] ${
                      isActive
                        ? "text-[#d4af37]"
                        : isDone
                        ? "text-emerald-300"
                        : "text-[#f3efe6]/60"
                    }`}
                  >
                    {stage.step} · {stage.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
