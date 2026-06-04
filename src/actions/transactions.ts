"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { TransactionItemInput } from "@/types";
import { TransactionType, AccountType } from "@prisma/client";

export async function getTransactions(month?: string) {
  const ref = month ? new Date(month) : new Date();
  const start = new Date(ref.getFullYear(), ref.getMonth(), 1);
  const end = new Date(ref.getFullYear(), ref.getMonth() + 1, 0, 23, 59, 59);

  return prisma.transaction.findMany({
    where: { date: { gte: start, lte: end } },
    include: { category: true, account: true, items: true },
    orderBy: { date: "desc" },
  });
}

export async function getAllTransactions() {
  return prisma.transaction.findMany({
    include: { category: true, account: true, items: true },
    orderBy: { date: "desc" },
  });
}

export async function createTransaction(data: {
  type: TransactionType;
  title: string;
  description?: string;
  receiptUrl?: string;
  date: string;
  categoryId: string;
  accountId?: string;
  amount: number;
  items?: TransactionItemInput[];
}) {
  const amount = data.items?.length
    ? data.items.reduce((s, i) => s + i.amount, 0)
    : data.amount;

  const tx = await prisma.$transaction(async (db) => {
    const created = await db.transaction.create({
      data: {
        type: data.type,
        title: data.title,
        description: data.description,
        receiptUrl: data.receiptUrl || null,
        date: new Date(data.date),
        categoryId: data.categoryId,
        accountId: data.accountId ?? null,
        amount,
        items: data.items?.length
          ? { create: data.items.map((i) => ({ name: i.name, amount: i.amount })) }
          : undefined,
      },
      include: { category: true, account: true, items: true },
    });

    if (
      data.type === TransactionType.Egreso &&
      data.accountId
    ) {
      const account = await db.account.findUnique({ where: { id: data.accountId } });
      if (
        account &&
        (account.type === AccountType.Tarjeta || account.type === AccountType.Prestamo)
      ) {
        await db.account.update({
          where: { id: data.accountId },
          data: { debtBalance: { increment: amount } },
        });
      }
    }

    return created;
  });

  revalidatePath("/");
  revalidatePath("/ledger");
  revalidatePath("/reports");
  return tx;
}

export async function updateTransaction(
  id: string,
  data: {
    title: string;
    description?: string;
    receiptUrl?: string;
    date: string;
    categoryId: string;
    amount: number;
  }
) {
  const updated = await prisma.transaction.update({
    where: { id },
    data: {
      title: data.title,
      description: data.description,
      receiptUrl: data.receiptUrl || null,
      date: new Date(data.date),
      categoryId: data.categoryId,
      amount: data.amount,
    },
    include: { category: true, account: true, items: true },
  });
  revalidatePath("/");
  revalidatePath("/ledger");
  revalidatePath("/reports");
  return updated;
}

export async function deleteTransaction(id: string) {
  const existing = await prisma.transaction.findUnique({
    where: { id },
    include: { account: true },
  });
  if (!existing) return;

  await prisma.$transaction(async (db) => {
    if (
      existing.type === TransactionType.Egreso &&
      existing.accountId &&
      existing.account &&
      (existing.account.type === AccountType.Tarjeta ||
        existing.account.type === AccountType.Prestamo)
    ) {
      await db.account.update({
        where: { id: existing.accountId },
        data: { debtBalance: { decrement: existing.amount } },
      });
    }
    await db.transaction.delete({ where: { id } });
  });

  revalidatePath("/");
  revalidatePath("/ledger");
  revalidatePath("/reports");
}
