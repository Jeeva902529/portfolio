import { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Play, RotateCcw } from "lucide-react";

const SAMPLE_ROWS = [
  {
    id: "WM-90412",
    channel: "Walmart WFS",
    marketplaceAmt: 142.5,
    netsuiteAmt: 142.5,
    status: "matched",
    note: "Settled · Fee & Tax Verified",
  },
  {
    id: "WM-90418",
    channel: "Walmart Seller",
    marketplaceAmt: 218.0,
    netsuiteAmt: 204.25,
    status: "variance",
    note: "Variance +$13.75 (Missing WFS Credit)",
  },
  {
    id: "TGT-4410",
    channel: "Target Plus",
    marketplaceAmt: 89.99,
    netsuiteAmt: 0,
    status: "missing",
    note: "Missing in NetSuite · Acked in DB",
  },
  {
    id: "AMZ-8821",
    channel: "Amazon UK",
    marketplaceAmt: 310.4,
    netsuiteAmt: 310.4,
    status: "matched",
    note: "Settled · FBA Lot Synced",
  },
];

export function MiniReconciliationDemo() {
  const [ran, setRan] = useState(true);
  const [filter, setFilter] = useState("all"); // all | exceptions

  const rows =
    filter === "exceptions"
      ? SAMPLE_ROWS.filter((r) => r.status !== "matched")
      : SAMPLE_ROWS;

  const totalVariance = SAMPLE_ROWS.reduce(
    (sum, r) => sum + Math.abs(r.marketplaceAmt - r.netsuiteAmt),
    0
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.25 }}
      className="w-full rounded-sm border border-[#d4af37]/30 bg-[#04070c]/90 p-5 shadow-2xl backdrop-blur-md"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f3efe6]/10 pb-3.5">
        <div>
          <span className="font-eyebrow text-xs font-medium uppercase tracking-[0.2em] text-[#d4af37]">
            Live Reconciliation Demo
          </span>
          <p className="mt-0.5 text-xs text-[#f3efe6]/60">
            Marketplace Settlement vs. NetSuite ERP (&gt; $0.01 threshold)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFilter((f) => (f === "all" ? "exceptions" : "all"))}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
              filter === "exceptions"
                ? "border-amber-400/50 bg-amber-500/15 text-amber-300"
                : "border-[#f3efe6]/15 text-[#f3efe6]/75 hover:border-[#d4af37]/50"
            }`}
          >
            {filter === "exceptions" ? "Exceptions Only (2)" : "Show Exceptions"}
          </button>

          <button
            type="button"
            onClick={() => {
              setRan(false);
              setTimeout(() => setRan(true), 220);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#d4af37] px-3.5 py-1 text-xs font-semibold text-[#04070c] transition hover:bg-[#e8c97a]"
          >
            {ran ? <RotateCcw className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            {ran ? "Re-run" : "Run Check"}
          </button>
        </div>
      </div>

      {/* Rows */}
      <div className="mt-3 divide-y divide-[#f3efe6]/10 font-mono text-xs">
        <div className="grid grid-cols-12 pb-2 text-[11px] uppercase tracking-wider text-[#f3efe6]/45">
          <span className="col-span-4">Order ID</span>
          <span className="col-span-3 text-right">Market</span>
          <span className="col-span-3 text-right">NetSuite</span>
          <span className="col-span-2 text-right">Diff</span>
        </div>

        {rows.map((row) => {
          const diff = row.marketplaceAmt - row.netsuiteAmt;
          const isIssue = ran && row.status !== "matched";
          return (
            <div key={row.id} className="py-2.5">
              <div className="grid grid-cols-12 items-center">
                <div className="col-span-4 flex items-center gap-2">
                  {ran ? (
                    isIssue ? (
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                    ) : (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    )
                  ) : (
                    <span className="h-2 w-2 rounded-full bg-slate-500" />
                  )}
                  <span className="font-semibold text-[#f3efe6]">{row.id}</span>
                </div>
                <span className="col-span-3 text-right text-[#f3efe6]/80">
                  ${row.marketplaceAmt.toFixed(2)}
                </span>
                <span className="col-span-3 text-right text-[#f3efe6]/80">
                  ${row.netsuiteAmt.toFixed(2)}
                </span>
                <span
                  className={`col-span-2 text-right font-semibold ${
                    !ran
                      ? "text-slate-400"
                      : isIssue
                      ? "text-amber-300"
                      : "text-emerald-400"
                  }`}
                >
                  {ran ? (diff === 0 ? "$0.00" : `+$${diff.toFixed(2)}`) : "—"}
                </span>
              </div>
              {ran && (
                <p
                  className={`mt-1 pl-5 text-[11px] ${
                    isIssue ? "text-amber-300/90" : "text-emerald-300/70"
                  }`}
                >
                  {row.channel} · {row.note}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Summary */}
      <div className="mt-3 flex items-center justify-between border-t border-[#f3efe6]/10 pt-3 text-xs">
        <span className="text-[#f3efe6]/60">
          {ran ? "2 Matched · 2 Flagged for ERP Sync" : "Scanning staging tables..."}
        </span>
        <span className="font-mono font-semibold text-amber-300">
          Net Variance: ${ran ? totalVariance.toFixed(2) : "0.00"}
        </span>
      </div>
    </motion.div>
  );
}
