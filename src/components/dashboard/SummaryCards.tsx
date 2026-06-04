"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { useTransactionStore } from "@/stores/useTransactionStore";
import { useAccountStore } from "@/stores/useAccountStore";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export function SummaryCards() {
  const income = useTransactionStore((s) => s.totalIncome());
  const expenses = useTransactionStore((s) => s.totalExpenses());
  const totalDebt = useAccountStore((s) => s.totalDebt());
  const accounts = useAccountStore((s) => s.accounts);

  const cards = [
    { title: "Gastos del mes", value: formatCurrency(expenses) },
    { title: "Ingresos del mes", value: formatCurrency(income) },
    { title: "Deuda total", value: formatCurrency(totalDebt) },
  ];

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid gap-4 sm:grid-cols-3"
    >
      {cards.map((c) => (
        <motion.div key={c.title} variants={item}>
          <Card className="border-teal-100">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {c.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold text-teal-600">{c.value}</p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
      {accounts
        .filter((a) => a.type === "Tarjeta" || a.type === "Prestamo")
        .map((a) => (
          <motion.div key={a.id} variants={item} className="sm:col-span-1">
            <Card className="border-gray-200">
              <CardContent className="pt-6">
                <p className="text-xs text-muted-foreground">{a.name}</p>
                <p className="text-lg font-medium">
                  {formatCurrency(Number(a.debtBalance.toString()))}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
    </motion.div>
  );
}
