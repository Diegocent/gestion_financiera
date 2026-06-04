"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function getPromotions() {
  return prisma.promotion.findMany({
    include: { category: true },
    orderBy: { storeName: "asc" },
  });
}

export async function createPromotion(data: {
  storeName: string;
  logoUrl?: string;
  detail: string;
  categoryId: string;
  activeDays: number[];
  startDate: string;
  endDate: string;
}) {
  const promo = await prisma.promotion.create({
    data: {
      storeName: data.storeName,
      logoUrl: data.logoUrl || null,
      detail: data.detail,
      categoryId: data.categoryId,
      activeDays: data.activeDays,
      startDate: new Date(data.startDate),
      endDate: new Date(data.endDate),
    },
    include: { category: true },
  });
  revalidatePath("/");
  revalidatePath("/promotions");
  return promo;
}

export async function deletePromotion(id: string) {
  await prisma.promotion.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/promotions");
}
