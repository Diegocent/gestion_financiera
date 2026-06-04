"use client";

import { useMemo, useState } from "react";
import type { TransactionWithRelations } from "@/types";
import { decimalToNumber } from "@/lib/utils";

export type SortKey = "title" | "amount" | "date" | "category";
export type SortDir = "asc" | "desc";

export function useLedgerTable(transactions: TransactionWithRelations[]) {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let rows = [...transactions];
    if (q) {
      rows = rows.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.category.name.toLowerCase().includes(q) ||
          String(decimalToNumber(t.amount)).includes(q)
      );
    }
    rows.sort((a, b) => {
      let cmp = 0;
      if (sortKey === "title") cmp = a.title.localeCompare(b.title);
      else if (sortKey === "amount")
        cmp = decimalToNumber(a.amount) - decimalToNumber(b.amount);
      else if (sortKey === "category")
        cmp = a.category.name.localeCompare(b.category.name);
      else cmp = new Date(a.date).getTime() - new Date(b.date).getTime();
      return sortDir === "asc" ? cmp : -cmp;
    });
    return rows;
  }, [transactions, search, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  return { filtered, search, setSearch, sortKey, sortDir, toggleSort };
}
