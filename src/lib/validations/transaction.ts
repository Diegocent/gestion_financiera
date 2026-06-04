import { z } from "zod";

export const itemSchema = z.object({
  name: z.string().min(1, "Nombre requerido"),
  amount: z.coerce.number().positive("Monto debe ser positivo"),
});

export const transactionFormSchema = z
  .object({
    type: z.enum(["Ingreso", "Egreso"]),
    title: z.string().min(1, "Título requerido"),
    description: z.string().optional(),
    receiptUrl: z.string().url().optional().or(z.literal("")),
    date: z.string().min(1),
    categoryId: z.string().min(1, "Categoría requerida"),
    paymentMethod: z.enum(["efectivo", "tarjeta"]).optional(),
    accountId: z.string().optional(),
    items: z.array(itemSchema).optional(),
    amount: z.coerce.number().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.type === "Egreso" && data.paymentMethod === "tarjeta" && !data.accountId) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Debes seleccionar una tarjeta",
        path: ["accountId"],
      });
    }
    if (data.type === "Egreso" && data.items && data.items.length > 0) {
      const total = data.items.reduce((s, i) => s + i.amount, 0);
      if (total <= 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "La suma de ítems debe ser positiva",
          path: ["items"],
        });
      }
    } else if (data.type === "Ingreso" || !data.items?.length) {
      const amt = data.amount ?? 0;
      if (amt <= 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "El monto debe ser mayor a cero",
          path: ["amount"],
        });
      }
    }
  });

export type TransactionFormValues = z.infer<typeof transactionFormSchema>;
