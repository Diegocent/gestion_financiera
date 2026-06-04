import { render, screen } from "@testing-library/react";
import { renderHook, act } from "@testing-library/react";
import { TransactionDirectionIcon } from "@/components/transactions/TransactionDirectionIcon";
import { useLedgerTable } from "@/hooks/useLedgerTable";
import type { TransactionWithRelations } from "@/types";
import { TransactionType, CategoryType } from "@prisma/client";
import { Prisma } from "@prisma/client";

const baseTx = (
  type: TransactionType,
  title: string,
  amount: number
): TransactionWithRelations => ({
  id: `tx-${title}`,
  amount: new Prisma.Decimal(amount),
  date: new Date("2025-06-01"),
  type,
  title,
  description: null,
  receiptUrl: null,
  categoryId: "cat-1",
  accountId: null,
  createdAt: new Date(),
  category: {
    id: "cat-1",
    name: "Test",
    type: CategoryType.Ambos,
    createdAt: new Date(),
  },
  account: null,
  items: [],
});

describe("Ledger UI", () => {
  it("renderiza triángulo verde para ingresos y rojo para egresos", () => {
    const { rerender } = render(<TransactionDirectionIcon type="Ingreso" />);
    expect(screen.getByTestId("icon-income")).toBeInTheDocument();

    rerender(<TransactionDirectionIcon type="Egreso" />);
    expect(screen.getByTestId("icon-expense")).toBeInTheDocument();
  });

  it("ordena y filtra con useLedgerTable", () => {
    const transactions = [
      baseTx(TransactionType.Ingreso, "Sueldo", 5000),
      baseTx(TransactionType.Egreso, "Compra", 1000),
    ];

    const { result } = renderHook(() => useLedgerTable(transactions));

    expect(result.current.filtered).toHaveLength(2);

    act(() => result.current.toggleSort("amount"));
    expect(result.current.sortKey).toBe("amount");

    act(() => result.current.setSearch("Sueldo"));
    expect(result.current.filtered).toHaveLength(1);
    expect(result.current.filtered[0]?.title).toBe("Sueldo");
  });
});
