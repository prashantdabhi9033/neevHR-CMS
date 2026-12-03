"use client";

import { useState } from "react";
import { NumberField, ResultRow } from "./CalcUI";
import { inr } from "@/lib/format";

// Figures as last notified; under the Code on Wages, 2019 (s.26) the
// government notifies these limits.
const ELIGIBILITY_CEILING = 21000; // monthly wage
const CALC_CEILING = 7000; // or the minimum wage, whichever is higher

export function BonusCalculator() {
  const [basic, setBasic] = useState("18000");
  const [rate, setRate] = useState("8.33");
  const [months, setMonths] = useState("12");
  const [minWage, setMinWage] = useState("");

  const b = parseFloat(basic) || 0;
  const r = Math.min(20, Math.max(8.33, parseFloat(rate) || 0));
  const m = Math.min(12, Math.max(0, parseFloat(months) || 0));
  const eligible = b <= ELIGIBILITY_CEILING;
  const mw = parseFloat(minWage) || 0;
  const calcCeiling = Math.max(CALC_CEILING, mw);
  const bonusWage = Math.min(b, calcCeiling);
  const bonus = bonusWage * (r / 100) * m;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4 rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
        <NumberField
          label="Basic + DA, per month"
          value={basic}
          onChange={setBasic}
          hint={`Eligible if ≤ ${inr(ELIGIBILITY_CEILING)} per month.`}
        />
        <NumberField
          label="Bonus rate"
          value={rate}
          onChange={setRate}
          suffix="%"
          hint="Between 8.33% (minimum) and 20% (maximum)."
        />
        <NumberField
          label="Monthly minimum wage for the employee's category (optional)"
          value={minWage}
          onChange={setMinWage}
          hint={`Bonus is calculated on ${inr(CALC_CEILING)} or this minimum wage, whichever is higher. Check your state's current notification.`}
        />
        <NumberField
          label="Months worked in the year"
          value={months}
          onChange={setMonths}
          suffix="mo"
        />
      </div>

      <div className="rounded-2xl border border-line bg-surface-soft p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand">
          Annual bonus payable
        </p>
        <p className="tnum mt-1 text-3xl font-bold text-ink">{inr(bonus)}</p>
        {!eligible && (
          <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700">
            Employees earning above {inr(ELIGIBILITY_CEILING)} per month are
            generally outside statutory bonus eligibility.
          </p>
        )}
        <div className="mt-5">
          <ResultRow label="Calculation ceiling" value={mw > CALC_CEILING ? `${inr(calcCeiling)} (minimum wage)` : inr(CALC_CEILING)} />
          <ResultRow label="Calculation wage" value={inr(bonusWage)} />
          <ResultRow label="Rate" value={`${r}%`} />
          <ResultRow label="Months" value={String(m)} />
          <ResultRow label="Bonus" value={inr(bonus)} strong />
        </div>
        {mw <= CALC_CEILING && (
          <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700">
            No minimum wage above {inr(CALC_CEILING)} entered, so the bonus uses
            the {inr(CALC_CEILING)} floor. Most state minimum wages are higher;
            enter yours for the statutory figure.
          </p>
        )}
        <p className="mt-4 text-xs text-muted">
          Code on Wages, 2019 (bonus provisions, which replaced the Payment of
          Bonus Act, 1965). Bonus is computed on the lower of the monthly wage
          and {inr(CALC_CEILING)} or the minimum wage, whichever is higher. The
          {" "}{inr(ELIGIBILITY_CEILING)} and {inr(CALC_CEILING)} figures are as last
          notified, and &quot;wage&quot; follows the Code&apos;s definition (allowances
          above 50% of pay are added back). Indicative only.
        </p>
      </div>
    </div>
  );
}
