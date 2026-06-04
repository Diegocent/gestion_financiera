import { create } from "zustand";
import type { TransactionWithRelations } from "@/types";
import { decimalToNumber } from "@/lib/utils";
import { isInMonth, sumByType } from "@/lib/transactions";

interface TransactionState {
  transactions: TransactionWithRelations[];
  selectedMonth: Date;
  setTransactions: (tx: TransactionWithRelations[]) => void;
  setSelectedMonth: (date: Date) => void;
  addOptimistic: (tx: TransactionWithRelations) => void;
  removeOptimistic: (id: string) => void;
  getMonthTransactions: () => TransactionWithRelations[];
  totalIncome: () => number;
  totalExpenses: () => number;
}

export const useTransactionStore = create<TransactionState>((set, get) => ({
  transactions: [],
  selectedMonth: new Date(),

  setTransactions: (transactions) => set({ transactions }),
  setSelectedMonth: (selectedMonth) => set({ selectedMonth }),

  addOptimistic: (tx) =>
    set((s) => ({ transactions: [tx, ...s.transactions] })),

  removeOptimistic: (id) =>
    set((s) => ({
      transactions: s.transactions.filter((t) => t.id !== id),
    })),

  getMonthTransactions: () => {
    const { transactions, selectedMonth } = get();
    return transactions.filter((t) =>
      isInMonth(new Date(t.date), selectedMonth)
    );
  },

  totalIncome: () => sumByType(get().getMonthTransactions(), "Ingreso"),
  totalExpenses: () => sumByType(get().getMonthTransactions(), "Egreso"),
}));

export function selectTotalDebtFromAccounts(
  accounts: { debtBalance: { toString(): string }; type: string }[]
): number {
  return accounts
    .filter((a) => a.type === "Tarjeta" || a.type === "Prestamo")
    .reduce((s, a) => s + decimalToNumber(a.debtBalance), 0);
}
