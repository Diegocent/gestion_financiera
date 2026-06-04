"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { TransactionType } from "@prisma/client";
import {
  transactionFormSchema,
  type TransactionFormValues,
} from "@/lib/validations/transaction";
import { createTransaction } from "@/actions/transactions";
import { useTransactionStore } from "@/stores/useTransactionStore";
import { useAccountStore } from "@/stores/useAccountStore";
import { useCategoryStore } from "@/stores/useCategoryStore";
import { TransactionTypeToggle } from "@/components/forms/TransactionTypeToggle";
import { TransactionItemsFields } from "@/components/forms/TransactionItemsFields";
import { CategoryQuickDialog } from "@/components/forms/CategoryQuickDialog";
import { AccountQuickDialog } from "@/components/forms/AccountQuickDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CategoryType } from "@prisma/client";

interface Props {
  onSuccess?: () => void;
}

export function TransactionForm({ onSuccess }: Props) {
  const accounts = useAccountStore((s) => s.accounts);
  const filterCategories = useCategoryStore((s) => s.filterByTransactionType);
  const addOptimistic = useTransactionStore((s) => s.addOptimistic);
  const incrementDebt = useAccountStore((s) => s.incrementDebt);

  const form = useForm<TransactionFormValues>({
    resolver: zodResolver(transactionFormSchema),
    defaultValues: {
      type: "Egreso",
      title: "",
      date: format(new Date(), "yyyy-MM-dd"),
      categoryId: "",
      paymentMethod: "efectivo",
      items: [],
      amount: 0,
    },
  });

  const txType = form.watch("type");
  const paymentMethod = form.watch("paymentMethod");
  const items = form.watch("items");
  const categories = useMemo(
    () => filterCategories(txType),
    [filterCategories, txType]
  );

  const itemsTotal = useMemo(
    () => (items ?? []).reduce((s, i) => s + (Number(i.amount) || 0), 0),
    [items]
  );

  const onSubmit = form.handleSubmit(async (data) => {
    const amount =
      data.type === "Egreso" && data.items && data.items.length > 0
        ? data.items.reduce((s, i) => s + i.amount, 0)
        : (data.amount ?? 0);

    const created = await createTransaction({
      type: data.type as TransactionType,
      title: data.title,
      description: data.description,
      receiptUrl: data.receiptUrl || undefined,
      date: data.date,
      categoryId: data.categoryId,
      accountId:
        data.type === "Egreso" && data.paymentMethod === "tarjeta"
          ? data.accountId
          : undefined,
      amount,
      items:
        data.type === "Egreso" && data.items?.length
          ? data.items
          : undefined,
    });

    addOptimistic(created);
    if (created.accountId && created.type === "Egreso") {
      incrementDebt(created.accountId, amount);
    }
    form.reset();
    onSuccess?.();
  });

  const cardAccounts = accounts.filter((a) => a.type === "Tarjeta");

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <TransactionTypeToggle
        value={txType}
        onChange={(v) => form.setValue("type", v)}
      />

      <div>
        <Label>Título</Label>
        <Input {...form.register("title")} />
        {form.formState.errors.title && (
          <p className="text-xs text-red-500">{form.formState.errors.title.message}</p>
        )}
      </div>

      <div>
        <Label>Categoría</Label>
        <Select
          value={form.watch("categoryId")}
          onValueChange={(v) => form.setValue("categoryId", v)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Seleccionar" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((c) => (
              <SelectItem key={c.id} value={c.id}>
                {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="mt-2">
          <CategoryQuickDialog
            defaultType={
              txType === "Ingreso" ? CategoryType.Ingreso : CategoryType.Egreso
            }
          />
        </div>
      </div>

      {txType === "Egreso" && (
        <>
          <div>
            <Label>Método de pago</Label>
            <Select
              value={paymentMethod}
              onValueChange={(v) =>
                form.setValue("paymentMethod", v as "efectivo" | "tarjeta")
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="efectivo">Efectivo</SelectItem>
                <SelectItem value="tarjeta">Tarjeta</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {paymentMethod === "tarjeta" && (
            <div>
              <Label>Tarjeta</Label>
              <Select
                value={form.watch("accountId") ?? ""}
                onValueChange={(v) => form.setValue("accountId", v)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar tarjeta" />
                </SelectTrigger>
                <SelectContent>
                  {cardAccounts.map((a) => (
                    <SelectItem key={a.id} value={a.id}>
                      {a.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {form.formState.errors.accountId && (
                <p className="text-xs text-red-500">
                  {form.formState.errors.accountId.message}
                </p>
              )}
              <div className="mt-2">
                <AccountQuickDialog />
              </div>
            </div>
          )}

          <TransactionItemsFields
            control={form.control}
            register={form.register}
          />
          {items && items.length > 0 ? (
            <p className="text-sm font-medium text-teal-600">
              Total: {itemsTotal.toLocaleString("es-PY")}
            </p>
          ) : (
            <div>
              <Label>Monto</Label>
              <Input type="number" {...form.register("amount")} />
            </div>
          )}

          <div>
            <Label>Comprobante (URL)</Label>
            <Input {...form.register("receiptUrl")} placeholder="https://..." />
          </div>
        </>
      )}

      {txType === "Ingreso" && (
        <div>
          <Label>Monto</Label>
          <Input type="number" {...form.register("amount")} />
          {form.formState.errors.amount && (
            <p className="text-xs text-red-500">
              {form.formState.errors.amount.message}
            </p>
          )}
        </div>
      )}

      <div>
        <Label>Fecha</Label>
        <Input type="date" {...form.register("date")} />
      </div>

      <div>
        <Label>Descripción</Label>
        <Input {...form.register("description")} />
      </div>

      <Button type="submit">Guardar registro</Button>
    </form>
  );
}
