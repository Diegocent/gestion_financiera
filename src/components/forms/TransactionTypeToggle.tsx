"use client";

import { cn } from "@/lib/utils";

interface Props {
  value: "Ingreso" | "Egreso";
  onChange: (v: "Ingreso" | "Egreso") => void;
}

export function TransactionTypeToggle({ value, onChange }: Props) {
  return (
    <div className="inline-flex rounded-lg border p-1 bg-muted">
      {(["Ingreso", "Egreso"] as const).map((t) => (
        <button
          key={t}
          type="button"
          onClick={() => onChange(t)}
          className={cn(
            "rounded-md px-4 py-2 text-sm font-medium transition-colors",
            value === t ? "bg-teal-500 text-white" : "text-gray-600"
          )}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
