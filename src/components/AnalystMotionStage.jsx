import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  BarChart3,
  Bot,
  CheckCircle2,
  Code2,
  Database,
  FileSpreadsheet,
  Globe,
  Layers,
  RefreshCw,
  ShieldCheck,
  Terminal,
  Workflow,
} from "lucide-react";
import { Eyebrow, SplitWords } from "./MotionPrimitives";

const ROW_ONE_TOOLS = [
  { name: "Python & Pandas", role: "ETL & Normalization", icon: Code2 },
  { name: "MySQL Stored Procs", role: "28-Table Reconciliation", icon: Database },
  { name: "MariaDB", role: "6-Proc Staging Pipeline", icon: Layers },
  { name: "PhpSpreadsheet", role: "Dynamic Excel Ingestion", icon: FileSpreadsheet },
  { name: "Selenium", role: "Automated FBA Lookups", icon: Bot },
  { name: "REST APIs", role: "Real-Time Order Sync", icon: RefreshCw },
];

const ROW_TWO_TOOLS = [
  { name: "NetSuite ERP", role: "Invoices & Credit Memos", icon: ShieldCheck },
  { name: "Power BI & DAX", role: "Executive KPI Dashboards", icon: BarChart3 },
  { name: "Amazon & Walmart", role: "50,000+ Daily Txns", icon: Globe },
  { name: "Target Plus", role: "30+ Client Monitors", icon: Workflow },
  { name: "Shopee 4 Markets", role: "SG · MY · TH · PH", icon: Terminal },
  { name: "Exception Audit", role: "Variance > $0.01 Flagged", icon: CheckCircle2 },
];

const FLOW_NODES = [
  { code: "01", title: "Ingest", tool: "Python · REST · Excel", stat: "50K+ rows/day" },
  { code: "02", title: "Normalize", tool: "Pandas · Multilingual", stat: "4 Markets" },
  { code: "03", title: "Reconcile", tool: "MySQL · Stored Procs", stat: ">$0.01 Audit" },
  { code: "04", title: "Publish", tool: "NetSuite · Power BI", stat: "30+ Clients" },
];

export function AnalystMotionStage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Counter-moving horizontal tool ribbons scrubbed directly by scroll
  const rowOneX = useTransform(scrollYProgress, [0, 1], ["-10%", "8%"]);
  const rowTwoX = useTransform(scrollYProgress, [0, 1], ["8%", "-10%"]);
  // Live pipeline beam progress scrubbed by scroll
  const beamScaleX = useTransform(scrollYProgress, [0.15, 0.75], [0, 1]);

  return (
    <section
      ref={containerRef}
      className="relative overflow-x-clip border-b border-[#f3efe6]/10 bg-[#060d18] py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Eyebrow>Analyst Workbench in Motion</Eyebrow>
        <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-display text-4xl font-light text-[#f3efe6] sm:text-5xl">
            <SplitWords text="Tools That Move Data at Scale" italicIndices={[3, 4]} />
          </h2>
          <p className="max-w-md text-xs leading-relaxed text-[#f3efe6]/65 sm:text-sm">
            Scroll to scrub the live ETL toolchain—moving raw marketplace settlements from ingestion
            through SQL reconciliation into verified NetSuite ERP &amp; Power BI books.
          </p>
        </div>

        {/* Scroll-Scrubbed 4-Node Data Flow Beam */}
        <div className="relative mt-14">
          <div className="hidden md:block">
            <div className="h-px w-full bg-[#f3efe6]/12" />
            <motion.div
              style={{ scaleX: beamScaleX }}
              className="h-[2px] w-full origin-left -translate-y-px bg-gradient-to-r from-[#d4af37] via-[#e8c97a] to-emerald-400"
            />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
            {FLOW_NODES.map((node) => (
              <div
                key={node.code}
                className="rounded-sm border border-[#f3efe6]/10 bg-[#04070c]/80 p-5 transition-colors hover:border-[#d4af37]/45"
              >
                <div className="flex items-center justify-between">
                  <span className="font-eyebrow text-[10px] uppercase tracking-[0.3em] text-[#d4af37]">
                    Stage {node.code}
                  </span>
                  <span className="font-eyebrow text-[10px] uppercase tracking-[0.2em] text-emerald-300/90">
                    {node.stat}
                  </span>
                </div>
                <h3 className="font-display mt-2 text-2xl font-light text-[#f3efe6]">
                  {node.title}
                </h3>
                <p className="mt-1 text-xs text-[#f3efe6]/55">{node.tool}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Counter-Moving Scroll-Scrubbed Analyst Tool Ribbons */}
      <div className="mt-14 space-y-4">
        <motion.div style={{ x: rowOneX }} className="flex gap-4 px-6 will-change-transform">
          {[...ROW_ONE_TOOLS, ...ROW_ONE_TOOLS].map((tool, idx) => {
            const Icon = tool.icon;
            return (
              <div
                key={`${tool.name}-${idx}`}
                className="flex shrink-0 items-center gap-3.5 rounded-sm border border-[#f3efe6]/12 bg-[#04070c]/90 px-5 py-3.5 backdrop-blur-md transition-colors hover:border-[#d4af37]/50"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 text-[#d4af37]">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-medium text-[#f3efe6] whitespace-nowrap">
                    {tool.name}
                  </p>
                  <p className="font-eyebrow text-[10px] uppercase tracking-[0.22em] text-[#f3efe6]/50 whitespace-nowrap">
                    {tool.role}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>

        <motion.div style={{ x: rowTwoX }} className="flex gap-4 px-6 will-change-transform">
          {[...ROW_TWO_TOOLS, ...ROW_TWO_TOOLS].map((tool, idx) => {
            const Icon = tool.icon;
            return (
              <div
                key={`${tool.name}-${idx}`}
                className="flex shrink-0 items-center gap-3.5 rounded-sm border border-[#f3efe6]/12 bg-[#04070c]/90 px-5 py-3.5 backdrop-blur-md transition-colors hover:border-[#d4af37]/50"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-400/25 bg-emerald-500/10 text-emerald-300">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-medium text-[#f3efe6] whitespace-nowrap">
                    {tool.name}
                  </p>
                  <p className="font-eyebrow text-[10px] uppercase tracking-[0.22em] text-[#f3efe6]/50 whitespace-nowrap">
                    {tool.role}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
