"use client";

import { formatCurrency } from "@/lib/utils";
import { useTransactionStore } from "@/stores/useTransactionStore";
import { CategoryCharts } from "@/components/reports/CategoryCharts";

export function ReportsPrintSection() {
  const transactions = useTransactionStore((s) => s.getMonthTransactions());
  const income = useTransactionStore((s) => s.totalIncome());
  const expenses = useTransactionStore((s) => s.totalExpenses());

  return (
    <div className="print-report space-y-8">
      <div className="print-only">
        <h1 className="text-2xl font-bold">Balance mensual</h1>
        <p className="text-sm text-gray-600">
          {new Date().toLocaleDateString("es-PY")}
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded border p-4">
          <p className="text-sm text-muted-foreground">Ingresos</p>
          <p className="text-xl font-semibold">{formatCurrency(income)}</p>
        </div>
        <div className="rounded border p-4">
          <p className="text-sm text-muted-foreground">Egresos</p>
          <p className="text-xl font-semibold">{formatCurrency(expenses)}</p>
        </div>
        <div className="rounded border p-4">
          <p className="text-sm text-muted-foreground">Balance</p>
          <p className="text-xl font-semibold">
            {formatCurrency(income - expenses)}
          </p>
        </div>
      </div>
      <CategoryCharts transactions={transactions} type="Egreso" />
      <CategoryCharts transactions={transactions} type="Ingreso" />
    </div>
  );
}
