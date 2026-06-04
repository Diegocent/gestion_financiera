import type { TransactionWithRelations } from "@/types";
import { decimalToNumber } from "@/lib/utils";

export function sumByType(
  transactions: TransactionWithRelations[],
  type: "Ingreso" | "Egreso"
): number {
  return transactions
    .filter((t) => t.type === type)
    .reduce((acc, t) => acc + decimalToNumber(t.amount), 0);
}

export function isInMonth(date: Date, ref: Date): boolean {
  return (
    date.getFullYear() === ref.getFullYear() &&
    date.getMonth() === ref.getMonth()
  );
}
