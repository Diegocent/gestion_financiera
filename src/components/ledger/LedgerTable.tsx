"use client";

import { Input } from "@/components/ui/input";
import type { TransactionWithRelations } from "@/types";
import { useLedgerTable } from "@/hooks/useLedgerTable";
import { LedgerTableHeader } from "@/components/ledger/LedgerTableHeader";
import { LedgerRow } from "@/components/ledger/LedgerRow";

interface Props {
  transactions: TransactionWithRelations[];
}

export function LedgerTable({ transactions }: Props) {
  const { filtered, search, setSearch, sortKey, sortDir, toggleSort } =
    useLedgerTable(transactions);

  return (
    <div className="space-y-4">
      <Input
        placeholder="Buscar por título, categoría o monto..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="Buscar transacciones"
      />
      <div className="overflow-x-auto rounded-lg border bg-white">
        <table className="w-full">
          <LedgerTableHeader
            sortKey={sortKey}
            sortDir={sortDir}
            onSort={toggleSort}
          />
          <tbody className="md:table-row-group space-y-2 md:space-y-0 p-2 md:p-0 block md:table-row-group">
            {filtered.map((t) => (
              <LedgerRow key={t.id} transaction={t} />
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="p-6 text-center text-sm text-muted-foreground">
            Sin registros para mostrar.
          </p>
        )}
      </div>
    </div>
  );
}
