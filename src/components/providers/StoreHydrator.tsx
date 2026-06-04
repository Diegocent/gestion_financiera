"use client";

import { useEffect } from "react";
import type { Account, Category } from "@prisma/client";
import type { PromotionWithCategory, TransactionWithRelations } from "@/types";
import { useTransactionStore } from "@/stores/useTransactionStore";
import { useAccountStore } from "@/stores/useAccountStore";
import { useCategoryStore } from "@/stores/useCategoryStore";
import { usePromoStore } from "@/stores/usePromoStore";

interface Props {
  transactions: TransactionWithRelations[];
  accounts: Account[];
  categories: Category[];
  promotions: PromotionWithCategory[];
}

export function StoreHydrator({
  transactions,
  accounts,
  categories,
  promotions,
}: Props) {
  const setTx = useTransactionStore((s) => s.setTransactions);
  const setAcc = useAccountStore((s) => s.setAccounts);
  const setCat = useCategoryStore((s) => s.setCategories);
  const setPromo = usePromoStore((s) => s.setPromotions);

  useEffect(() => {
    setTx(transactions);
    setAcc(accounts);
    setCat(categories);
    setPromo(promotions);
  }, [transactions, accounts, categories, promotions, setTx, setAcc, setCat, setPromo]);

  return null;
}
