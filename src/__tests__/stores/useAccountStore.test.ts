import { useAccountStore } from "@/stores/useAccountStore";
import type { Account } from "@prisma/client";
import { AccountType } from "@prisma/client";
import { Prisma } from "@prisma/client";

const atlasAccount: Account = {
  id: "atlas-1",
  name: "tc atlas",
  type: AccountType.Tarjeta,
  debtBalance: new Prisma.Decimal(10000),
  createdAt: new Date(),
};

describe("useAccountStore", () => {
  beforeEach(() => {
    useAccountStore.setState({ accounts: [atlasAccount] });
  });

  it("incrementa la deuda de tc atlas exactamente en el monto del gasto", () => {
    useAccountStore.getState().incrementDebt("atlas-1", 5000);
    expect(useAccountStore.getState().getAccountDebt("atlas-1")).toBe(15000);
  });

  it("calcula deuda total de tarjetas y préstamos", () => {
    useAccountStore.getState().incrementDebt("atlas-1", 2000);
    expect(useAccountStore.getState().totalDebt()).toBe(12000);
  });
});
