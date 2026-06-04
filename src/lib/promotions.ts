import type { PromotionWithCategory } from "@/types";

export function isPromotionActiveToday(
  promo: Pick<PromotionWithCategory, "activeDays" | "startDate" | "endDate">,
  date: Date = new Date()
): boolean {
  const day = date.getDay();
  const time = date.getTime();
  const start = new Date(promo.startDate).setHours(0, 0, 0, 0);
  const end = new Date(promo.endDate).setHours(23, 59, 59, 999);
  return promo.activeDays.includes(day) && time >= start && time <= end;
}

export function filterActivePromotions(
  promos: PromotionWithCategory[],
  date?: Date
): PromotionWithCategory[] {
  return promos.filter((p) => isPromotionActiveToday(p, date));
}
