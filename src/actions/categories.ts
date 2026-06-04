"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { CategoryType } from "@prisma/client";

export async function getCategories() {
  return prisma.category.findMany({ orderBy: { name: "asc" } });
}

export async function createCategory(data: { name: string; type: CategoryType }) {
  const category = await prisma.category.create({ data });
  revalidatePath("/");
  revalidatePath("/ledger");
  revalidatePath("/promotions");
  return category;
}
