"use client";

import { useMemo } from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import type { TransactionWithRelations } from "@/types";
import { decimalToNumber } from "@/lib/utils";

const COLORS = ["#14b8a6", "#5eead4", "#0d9488", "#99f6e4", "#115e59"];

interface Props {
  transactions: TransactionWithRelations[];
  type: "Ingreso" | "Egreso";
}

export function CategoryCharts({ transactions, type }: Props) {
  const data = useMemo(() => {
    const map = new Map<string, number>();
    transactions
      .filter((t) => t.type === type)
      .forEach((t) => {
        const key = t.category.name;
        map.set(key, (map.get(key) ?? 0) + decimalToNumber(t.amount));
      });
    return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
  }, [transactions, type]);

  if (data.length === 0) return null;

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="h-72">
        <h3 className="mb-2 text-sm font-medium">{type} por categoría (barras)</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="value" fill="#14b8a6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="h-72">
        <h3 className="mb-2 text-sm font-medium">{type} por categoría (pastel)</h3>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
