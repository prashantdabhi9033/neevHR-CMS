"use client";

import { useState } from "react";
import { NumberField, ResultRow, SegField } from "./CalcUI";
import { inr } from "@/lib/format";

const CAP = 2000000; // Rs 20 lakh statutory ceiling

export function GratuityCalculator() {
  const [salary, setSalary] = useState("60000");
  const [years, setYears] = useState("7");
  const [type, setType] = useState<"permanent" | "fixed">("permanent");

  const s = parseFloat(salary) || 0;
  const y = parseFloat(years) || 0;
  const raw = (15 * s * y) / 26;
  const payable = Math.min(raw, CAP);
  const minYears = type === "fixed" ? 1 : 5;
  const eligible = y >= minYears;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4 rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
        <SegField
          label="Employment type"
          value={type}
          options={[
            { label: "Permanent", value: "permanent" },
            { label: "Fixed-term", value: "fixed" },
          ]}
          onChange={setType}
        />
        <NumberField
          label="Last drawn salary (Basic + DA), per month"
          value={salary}
          onChange={setSalary}
        />
        <NumberField
          label="Years of service"
          value={years}
          onChange={setYears}
          suffix="yrs"
          hint="Enter completed years; a part year of more than 6 months counts as a full year."
        />
      </div>

      <div className="rounded-2xl border border-line bg-surface-soft p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand">
          Gratuity payable
        </p>
        <p className="tnum mt-1 text-3xl font-bold text-ink">{inr(eligible ? payable : 0)}</p>
        {!eligible && (
          <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700">
            {type === "fixed"
              ? "Fixed-term employees qualify after 1 year of service under the Code on Social Security, 2020."
              : "Permanent employees generally qualify after 5 years of continuous service, except on death or disablement."}
            {" "}The figure below shows what the formula gives once eligible.
          </p>
        )}
        <div className="mt-5">
          <ResultRow label="Formula" value="15 × salary × years ÷ 26" />
          <ResultRow label="Computed" value={inr(raw)} />
          {raw > CAP && (
            <ResultRow label="Statutory cap" value={inr(CAP)} />
          )}
          <ResultRow label="Payable" value={inr(eligible ? payable : 0)} strong />
        </div>
        <p className="mt-4 text-xs text-muted">
          Standard formula for covered establishments, now under the Code on
          Social Security, 2020. The maximum is {inr(CAP)}. Salary here is Basic
          + DA; under the Code&apos;s wage definition, allowances above 50% of
          total pay are added back to wages. Indicative only.
        </p>
      </div>
    </div>
  );
}
