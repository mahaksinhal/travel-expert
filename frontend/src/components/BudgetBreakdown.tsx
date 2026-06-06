// C:\Users\mahak\.gemini\antigravity-ide\scratch\travel-expert\frontend\src\components\BudgetBreakdown.tsx
import React from "react";
import type { BudgetBreakdown as BudgetType } from "../types";
import { Coins, PiggyBank, Sparkles } from "lucide-react";

interface BudgetBreakdownProps {
  budget: BudgetType;
}

export const BudgetBreakdown: React.FC<BudgetBreakdownProps> = ({ budget }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 px-1">
        <Coins className="h-5 w-5 text-accent-emerald" />
        <h3 className="text-xl font-extrabold text-white tracking-tight">
          Estimated Budget Breakdown
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Summary Cards */}
        <div className="lg:col-span-1 space-y-4">
          <div className="rounded-2xl border border-border bg-background-card p-6 text-center space-y-2">
            <span className="text-xs uppercase tracking-wider text-text-secondary font-bold">
              Total Budget Estimate
            </span>
            <p className="text-2xl sm:text-3xl font-black text-accent-emerald">
              {budget.totalEstimate}
            </p>
            <div className="h-px bg-slate-800 my-2" />
            <p className="text-sm text-text-secondary">
              Average per day: <span className="text-white font-semibold">{budget.perDayEstimate}</span>
            </p>
          </div>

          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
            <h4 className="text-xs font-bold text-amber-500 uppercase tracking-wider flex items-center gap-1.5 mb-2.5">
              <PiggyBank className="h-4 w-4" />
              Local Money-Saving Tips
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-amber-200/90 list-disc pl-4 leading-relaxed">
              {budget.tips && budget.tips.map((tip: string, idx: number) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Side: Category Table */}
        <div className="lg:col-span-2 rounded-2xl border border-border bg-background-card overflow-hidden">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-border bg-slate-800/50">
                <th className="p-4 font-bold text-white uppercase tracking-wider">Expense Category</th>
                <th className="p-4 font-bold text-white uppercase tracking-wider text-right">Estimated Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              <tr>
                <td className="p-4 text-text-secondary flex items-center gap-2">
                  <span className="text-base">🏨</span> Accommodation / Stay
                </td>
                <td className="p-4 text-white font-semibold text-right">{budget.accommodation}</td>
              </tr>
              <tr>
                <td className="p-4 text-text-secondary flex items-center gap-2">
                  <span className="text-base">🍛</span> Food & Dining
                </td>
                <td className="p-4 text-white font-semibold text-right">{budget.food}</td>
              </tr>
              <tr>
                <td className="p-4 text-text-secondary flex items-center gap-2">
                  <span className="text-base">🚗</span> Local Transport & Transit
                </td>
                <td className="p-4 text-white font-semibold text-right">{budget.transport}</td>
              </tr>
              <tr>
                <td className="p-4 text-text-secondary flex items-center gap-2">
                  <span className="text-base">🎟️</span> Activities & Entry Fees
                </td>
                <td className="p-4 text-white font-semibold text-right">{budget.activities}</td>
              </tr>
              {budget.shopping && (
                <tr>
                  <td className="p-4 text-text-secondary flex items-center gap-2">
                    <span className="text-base">🛍️</span> Shopping (Approximate)
                  </td>
                  <td className="p-4 text-white font-semibold text-right">{budget.shopping}</td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="bg-slate-800/30 p-4 border-t border-border flex items-center gap-2 text-xs text-text-secondary italic">
            <Sparkles className="h-3.5 w-3.5 text-accent-indigo shrink-0" />
            <span>Prices are approximate estimations as of 2024-2025. Verify rates locally.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
