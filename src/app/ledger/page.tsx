"use client";

import { useTransactionStore } from "@/stores/useTransactionStore";
import { LedgerTable } from "@/components/ledger/LedgerTable";
import { TransactionFormDialog } from "@/components/forms/TransactionFormDialog";

export default function LedgerPage() {
  const transactions = useTransactionStore((s) => s.transactions);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold">Libro Mayor</h1>
        <TransactionFormDialog />
      </div>
      <LedgerTable transactions={transactions} />
    </div>
  );
}
