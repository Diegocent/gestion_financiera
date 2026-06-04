import { useTransactionStore } from "@/stores/useTransactionStore";
import type { TransactionWithRelations } from "@/types";
import { TransactionType, CategoryType } from "@prisma/client";
import { Prisma } from "@prisma/client";

const mkTx = (type: TransactionType, amount: number): TransactionWithRelations => ({
  id: `t-${amount}`,
  amount: new Prisma.Decimal(amount),
  date: new Date(),
  type,
  title: "Test",
  description: null,
  receiptUrl: null,
  categoryId: "c1",
  accountId: null,
  createdAt: new Date(),
  category: {
    id: "c1",
    name: "Cat",
    type: CategoryType.Ambos,
    createdAt: new Date(),
  },
  account: null,
  items: [],
});

describe("useTransactionStore", () => {
  beforeEach(() => {
    useTransactionStore.setState({
      transactions: [mkTx("Ingreso", 10000), mkTx("Egreso", 3000)],
      selectedMonth: new Date(),
    });
  });

  it("calcula ingresos y egresos del mes", () => {
    expect(useTransactionStore.getState().totalIncome()).toBe(10000);
    expect(useTransactionStore.getState().totalExpenses()).toBe(3000);
  });
});
