import { create } from "zustand";
import type { Account } from "@prisma/client";
import { Prisma } from "@prisma/client";
import { decimalToNumber } from "@/lib/utils";

interface AccountState {
  accounts: Account[];
  setAccounts: (accounts: Account[]) => void;
  addAccount: (account: Account) => void;
  incrementDebt: (accountId: string, amount: number) => void;
  decrementDebt: (accountId: string, amount: number) => void;
  totalDebt: () => number;
  getAccountDebt: (accountId: string) => number;
}

export const useAccountStore = create<AccountState>((set, get) => ({
  accounts: [],

  setAccounts: (accounts) => set({ accounts }),

  addAccount: (account) =>
    set((s) => ({ accounts: [...s.accounts, account] })),

  incrementDebt: (accountId, amount) =>
    set((s) => ({
      accounts: s.accounts.map((a) =>
        a.id === accountId
          ? {
              ...a,
              debtBalance: new Prisma.Decimal(
                decimalToNumber(a.debtBalance) + amount
              ),
            }
          : a
      ),
    })),

  decrementDebt: (accountId, amount) =>
    set((s) => ({
      accounts: s.accounts.map((a) =>
        a.id === accountId
          ? {
              ...a,
              debtBalance: new Prisma.Decimal(
                Math.max(0, decimalToNumber(a.debtBalance) - amount)
              ),
            }
          : a
      ),
    })),

  totalDebt: () =>
    get()
      .accounts.filter((a) => a.type === "Tarjeta" || a.type === "Prestamo")
      .reduce((sum, a) => sum + decimalToNumber(a.debtBalance), 0),

  getAccountDebt: (accountId) => {
    const acc = get().accounts.find((a) => a.id === accountId);
    return acc ? decimalToNumber(acc.debtBalance) : 0;
  },
}));
