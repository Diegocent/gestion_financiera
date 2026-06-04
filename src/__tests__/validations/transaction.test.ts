import { transactionFormSchema } from "@/lib/validations/transaction";

describe("transactionFormSchema", () => {
  it("rechaza egreso con tarjeta sin accountId", () => {
    const result = transactionFormSchema.safeParse({
      type: "Egreso",
      title: "Compra",
      date: "2025-06-01",
      categoryId: "cat-1",
      paymentMethod: "tarjeta",
      amount: 100,
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((i) => i.path.join("."));
      expect(paths.some((p) => p.includes("accountId"))).toBe(true);
    }
  });

  it("rechaza monto negativo en ingreso", () => {
    const result = transactionFormSchema.safeParse({
      type: "Ingreso",
      title: "Sueldo",
      date: "2025-06-01",
      categoryId: "cat-1",
      amount: -100,
    });
    expect(result.success).toBe(false);
  });

  it("acepta egreso con ítems válidos", () => {
    const result = transactionFormSchema.safeParse({
      type: "Egreso",
      title: "Super",
      date: "2025-06-01",
      categoryId: "cat-1",
      paymentMethod: "efectivo",
      items: [{ name: "Empanadas", amount: 9000 }],
    });
    expect(result.success).toBe(true);
  });
});
