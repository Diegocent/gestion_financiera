"use client";

import { format } from "date-fns";
import { es } from "date-fns/locale";
import type { TransactionWithRelations } from "@/types";
import { formatCurrency, decimalToNumber } from "@/lib/utils";
import { TransactionDirectionIcon } from "@/components/transactions/TransactionDirectionIcon";
import { LedgerRowActions } from "@/components/ledger/LedgerRowActions";

interface Props {
  transaction: TransactionWithRelations;
}

export function LedgerRow({ transaction }: Props) {
  const amount = decimalToNumber(transaction.amount);

  return (
    <>
      <tr className="hidden md:table-row border-b hover:bg-gray-50">
        <td className="p-3">
          <TransactionDirectionIcon type={transaction.type} />
        </td>
        <td className="p-3 text-sm">{transaction.title}</td>
        <td className="p-3 text-sm text-muted-foreground">
          {transaction.category.name}
        </td>
        <td className="p-3 text-sm font-medium">{formatCurrency(amount)}</td>
        <td className="p-3 text-sm text-muted-foreground">
          {format(new Date(transaction.date), "dd MMM yyyy", { locale: es })}
        </td>
        <td className="p-3 text-right">
          <LedgerRowActions transaction={transaction} />
        </td>
      </tr>
      <div className="md:hidden rounded-lg border p-4 space-y-2">
        <div className="flex items-center gap-2">
          <TransactionDirectionIcon type={transaction.type} />
          <span className="font-medium">{transaction.title}</span>
        </div>
        <p className="text-sm text-muted-foreground">{transaction.category.name}</p>
        <p className="text-sm font-semibold">{formatCurrency(amount)}</p>
        <LedgerRowActions transaction={transaction} />
      </div>
    </>
  );
}
