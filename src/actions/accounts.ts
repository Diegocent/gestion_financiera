"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { AccountType } from "@prisma/client";

export async function getAccounts() {
  return prisma.account.findMany({ orderBy: { name: "asc" } });
}

export async function createAccount(data: {
  name: string;
  type: AccountType;
}) {
  const account = await prisma.account.create({ data });
  revalidatePath("/");
  revalidatePath("/ledger");
  return account;
}
