import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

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
            initial={{ y: "105%" }}
            animate={shouldShow ? { y: "0%" } : { y: "105%" }}
            transition={{
              duration: 0.65,
              delay: delay + idx * 0.045,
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
      <span className="font-eyebrow text-xs font-medium uppercase tracking-[0.22em] text-[#d4af37]">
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
    ["inset(4% 4% 4% 4%)", "inset(0% 0% 0% 0%)"]
  );
  const scale = useTransform(scrollYProgress, [0, 1], [1.03, 1]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ clipPath }} className="h-full w-full overflow-hidden">
        <motion.img
          src={src}
          alt={alt}
          style={{ scale }}
          className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-105"
        />
      </motion.div>
    </div>
  );
}

export function CountUpStat({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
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
    const duration = 900;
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
