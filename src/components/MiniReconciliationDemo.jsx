import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Play, RotateCcw, XCircle } from "lucide-react";

const SAMPLE_ORDERS = [
  { id: "AMZ-10421", amazon: 184.5, netsuite: 184.5, status: "matched" },
  { id: "AMZ-10422", amazon: 92.0, netsuite: 92.0, status: "matched" },
  { id: "AMZ-10423", amazon: 245.75, netsuite: 231.25, status: "mismatch" },
  { id: "AMZ-10424", amazon: 64.99, netsuite: 64.99, status: "matched" },
  { id: "AMZ-10425", amazon: 129.4, netsuite: null, status: "missing" },
  { id: "AMZ-10426", amazon: 310.0, netsuite: 310.0, status: "matched" },
];

export function MiniReconciliationDemo() {
  const prefersReducedMotion = useReducedMotion();
  const [revealedCount, setRevealedCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef(null);

  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearTimer();
  }, []);

  const handleReconcile = () => {
    clearTimer();
    if (prefersReducedMotion) {
      setRevealedCount(SAMPLE_ORDERS.length);
      setIsRunning(false);
      return;
    }

    setRevealedCount(0);
    setIsRunning(true);
    let step = 0;

    timerRef.current = setInterval(() => {
      step += 1;
      setRevealedCount(step);
      if (step >= SAMPLE_ORDERS.length) {
        clearTimer();
        setIsRunning(false);
      }
    }, 240);
  };

  const handleReset = () => {
    clearTimer();
    setIsRunning(false);
    setRevealedCount(0);
  };

  const done = revealedCount === SAMPLE_ORDERS.length;

  return (
    <div className="w-full rounded-sm border border-[#d4af37]/30 bg-[#04070c]/95 p-5 shadow-2xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f3efe6]/10 pb-3.5">
        <div>
          <span className="font-eyebrow text-xs font-medium uppercase tracking-[0.16em] text-[#d4af37]">
            Sample data
          </span>
          <p className="mt-0.5 text-[15px] font-medium text-[#f3efe6]">
            Amazon vs. NetSuite Reconciliation
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReconcile}
            disabled={isRunning}
            className="font-eyebrow inline-flex items-center gap-1.5 rounded-full bg-[#d4af37] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#04070c] transition hover:bg-[#e8c97a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8c97a] disabled:opacity-60"
          >
            <Play className="h-3.5 w-3.5" />
            {isRunning ? "Checking..." : "Reconcile"}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="font-eyebrow inline-flex items-center gap-1.5 rounded-full border border-[#f3efe6]/20 px-3.5 py-2 text-xs uppercase tracking-[0.14em] text-[#f3efe6]/85 transition hover:border-[#d4af37] hover:text-[#d4af37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-left font-mono text-xs">
          <thead>
            <tr className="border-b border-[#f3efe6]/10 text-[#f3efe6]/60">
              <th className="py-2 pr-2 font-medium">Order ID</th>
              <th className="py-2 px-2 text-right font-medium">Amazon</th>
              <th className="py-2 px-2 text-right font-medium">NetSuite</th>
              <th className="py-2 pl-2 text-right font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f3efe6]/10">
            {SAMPLE_ORDERS.map((order, idx) => {
              const isRevealed = idx < revealedCount;
              const diff =
                order.netsuite === null ? null : order.amazon - order.netsuite;

              return (
                <tr key={order.id} className="text-[#f3efe6]/90">
                  <td className="py-2.5 pr-2 font-semibold">{order.id}</td>
                  <td className="py-2.5 px-2 text-right">${order.amazon.toFixed(2)}</td>
                  <td className="py-2.5 px-2 text-right">
                    {order.netsuite === null ? "—" : `$${order.netsuite.toFixed(2)}`}
                  </td>
                  <td className="py-2.5 pl-2 text-right">
                    {!isRevealed ? (
                      <span className="text-[#f3efe6]/40">Pending</span>
                    ) : order.status === "matched" ? (
                      <span className="inline-flex items-center justify-end gap-1 font-medium text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Matched
                      </span>
                    ) : order.status === "mismatch" ? (
                      <span className="inline-flex items-center justify-end gap-1 font-medium text-[#d4af37]">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        +${diff.toFixed(2)}
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-end gap-1 font-medium text-red-400">
                        <XCircle className="h-3.5 w-3.5" />
                        Missing
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Summary Line */}
      <div
        aria-live="polite"
        className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#f3efe6]/10 pt-3 text-xs"
      >
        {revealedCount === 0 ? (
          <span className="text-[#f3efe6]/65">
            Click &quot;Reconcile&quot; to check 6 sample orders (&gt; $0.01 threshold).
          </span>
        ) : (
          <span className="text-[#f3efe6]/90">
            <span className="text-emerald-300">4 matched</span>
            {" · "}
            <span className="text-[#d4af37]">1 mismatch (&gt; $0.01)</span>
            {" · "}
            <span className="text-red-400">1 missing in NetSuite</span>
            {!done ? " (checking...)" : ""}
          </span>
        )}
      </div>
    </div>
  );
}
