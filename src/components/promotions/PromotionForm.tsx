"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  promotionFormSchema,
  type PromotionFormValues,
} from "@/lib/validations/promotion";
import { createPromotion } from "@/actions/promotions";
import { usePromoStore } from "@/stores/usePromoStore";
import { useCategoryStore } from "@/stores/useCategoryStore";
import { WEEKDAY_LABELS } from "@/constants/app";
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
  onSuccess?: () => void;
}

export function PromotionForm({ onSuccess }: Props) {
  const categories = useCategoryStore((s) => s.categories);
  const addPromotion = usePromoStore((s) => s.addPromotion);
  const [selectedDays, setSelectedDays] = useState<number[]>([]);

  const form = useForm<PromotionFormValues>({
    resolver: zodResolver(promotionFormSchema),
    defaultValues: {
      storeName: "",
      logoUrl: "",
      detail: "",
      categoryId: "",
      activeDays: [],
      startDate: "",
      endDate: "",
    },
  });

  const toggleDay = (day: number) => {
    setSelectedDays((prev) => {
      const next = prev.includes(day)
        ? prev.filter((d) => d !== day)
        : [...prev, day];
      form.setValue("activeDays", next);
      return next;
    });
  };

  const onSubmit = form.handleSubmit(async (data) => {
    const promo = await createPromotion(data);
    addPromotion(promo);
    form.reset();
    setSelectedDays([]);
    onSuccess?.();
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <Label>Comercio</Label>
        <Input {...form.register("storeName")} />
      </div>
      <div>
        <Label>Logo (URL)</Label>
        <Input {...form.register("logoUrl")} />
      </div>
      <div>
        <Label>Detalle</Label>
        <Input {...form.register("detail")} />
      </div>
      <div>
        <Label>Categoría comercial</Label>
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
      </div>
      <div>
        <Label>Días activos</Label>
        <div className="flex flex-wrap gap-2">
          {WEEKDAY_LABELS.map((label, index) => (
            <Button
              key={label}
              type="button"
              variant={selectedDays.includes(index) ? "default" : "outline"}
              size="sm"
              onClick={() => toggleDay(index)}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label>Inicio</Label>
          <Input type="date" {...form.register("startDate")} />
        </div>
        <div>
          <Label>Fin</Label>
          <Input type="date" {...form.register("endDate")} />
        </div>
      </div>
      <Button type="submit">Guardar promoción</Button>
    </form>
  );
}
