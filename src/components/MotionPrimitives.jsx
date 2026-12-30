import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useScroll, useTransform } from "framer-motion";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export function PreloaderCurtain({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 950;
    let raf;

    const tick = (now) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onDone?.();
        }, 180);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-4%" }}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#04070c] px-6 text-center"
        >
          <span className="font-eyebrow text-[10px] uppercase tracking-[0.45em] text-[#d4af37]">
            Data &amp; ERP Portfolio
          </span>
          <h2 className="font-display mt-4 text-3xl font-light tracking-[0.35em] text-[#f3efe6] sm:text-5xl">
            JEEVANANTHAM
          </h2>
          <div className="mt-8 h-px w-48 overflow-hidden bg-white/15">
            <div
              className="h-full bg-[#d4af37] transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-eyebrow mt-3 text-[10px] tracking-[0.35em] text-[#f3efe6]/50">
            PREPARING EXPERIENCE · {progress}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SplitWords({
  text,
  className = "",
  delay = 0,
  italicIndices = [],
  immediate = false,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const shouldShow = immediate || inView;
  const words = text.split(" ");

  return (
    <span ref={ref} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="mr-[0.26em] inline-block overflow-hidden align-bottom"
        >
          <motion.span
            initial={{ y: "110%" }}
            animate={shouldShow ? { y: "0%" } : { y: "110%" }}
            transition={{
              duration: 0.85,
              delay: delay + idx * 0.06,
              ease: LUXURY_EASE,
            }}
            className={`inline-block ${italicIndices.includes(idx) ? "italic text-[#e8c97a]" : ""}`}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Eyebrow({ children }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-8 bg-[#d4af37]/60" />
      <span className="font-eyebrow text-[11px] font-medium uppercase tracking-[0.32em] text-[#d4af37]">
        {children}
      </span>
    </div>
  );
}

export function ClipRevealMedia({ src, alt, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(5% 5% 5% 5%)", "inset(0% 0% 0% 0%)"]
  );
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ clipPath }} className="h-full w-full overflow-hidden">
        <motion.img
          src={src}
          alt={alt}
          style={{ scale }}
          className="h-full w-full object-cover object-top transition-transform duration-[1100ms] ease-out group-hover:scale-105"
        />
      </motion.div>
    </div>
  );
}

export function CountUpStat({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    const match = String(value).match(/^([\d,.]+)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }
    const rawNum = parseFloat(match[1].replace(/,/g, ""));
    const suffix = match[2] || "";
    const hasComma = match[1].includes(",");
    const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0;

    const start = performance.now();
    const duration = 1100;
    let raf;

    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = rawNum * eased;
      const formatted =
        decimals > 0
          ? current.toFixed(decimals)
          : hasComma
          ? Math.round(current).toLocaleString()
          : Math.round(current).toString();
      setDisplay(`${formatted}${suffix}`);
      if (t < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return <span ref={ref}>{display}</span>;
}
