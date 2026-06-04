"use client";

import { useState } from "react";
import { format } from "date-fns";
import type { TransactionWithRelations } from "@/types";
import { updateTransaction } from "@/actions/transactions";
import { useTransactionStore } from "@/stores/useTransactionStore";
import { useCategoryStore } from "@/stores/useCategoryStore";
import { decimalToNumber } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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

interface Props {
  transaction: TransactionWithRelations;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TransactionEditDialog({
  transaction,
  open,
  onOpenChange,
}: Props) {
  const categories = useCategoryStore((s) => s.categories);
  const setTransactions = useTransactionStore((s) => s.setTransactions);
  const all = useTransactionStore((s) => s.transactions);

  const [title, setTitle] = useState(transaction.title);
  const [amount, setAmount] = useState(String(decimalToNumber(transaction.amount)));
  const [date, setDate] = useState(
    format(new Date(transaction.date), "yyyy-MM-dd")
  );
  const [categoryId, setCategoryId] = useState(transaction.categoryId);

  const handleSave = async () => {
    const updated = await updateTransaction(transaction.id, {
      title,
      date,
      categoryId,
      amount: Number(amount),
      description: transaction.description ?? undefined,
      receiptUrl: transaction.receiptUrl ?? undefined,
    });
    setTransactions(
      all.map((t) => (t.id === updated.id ? { ...updated, items: t.items } : t))
    );
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Editar registro</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label>Título</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div>
            <Label>Monto</Label>
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <div>
            <Label>Fecha</Label>
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <Label>Categoría</Label>
            <Select value={categoryId} onValueChange={setCategoryId}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button onClick={handleSave}>Guardar cambios</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
