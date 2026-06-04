import { z } from "zod";

export const promotionFormSchema = z.object({
  storeName: z.string().min(1, "Nombre del comercio requerido"),
  logoUrl: z.string().url().optional().or(z.literal("")),
  detail: z.string().min(1, "Detalle requerido"),
  categoryId: z.string().min(1, "Categoría requerida"),
  activeDays: z.array(z.number().min(0).max(6)).min(1, "Selecciona al menos un día"),
  startDate: z.string().min(1),
  endDate: z.string().min(1),
});

export type PromotionFormValues = z.infer<typeof promotionFormSchema>;
