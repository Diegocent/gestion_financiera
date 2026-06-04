"use client";

import {
  useFieldArray,
  type Control,
  type UseFormRegister,
} from "react-hook-form";
import type { TransactionFormValues } from "@/lib/validations/transaction";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface Props {
  control: Control<TransactionFormValues>;
  register: UseFormRegister<TransactionFormValues>;
}

export function TransactionItemsFields({ control, register }: Props) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  return (
    <div className="space-y-3 rounded-md border p-4">
      <Label>Desglose de compra</Label>
      {fields.map((field, index) => (
        <div key={field.id} className="flex flex-col gap-2 sm:flex-row">
          <Input
            placeholder="Nombre (ej. Empanadas)"
            {...register(`items.${index}.name`)}
          />
          <Input
            type="number"
            placeholder="Monto"
            {...register(`items.${index}.amount`, { valueAsNumber: true })}
          />
          <Button type="button" variant="outline" onClick={() => remove(index)}>
            Quitar
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        onClick={() => append({ name: "", amount: 0 })}
      >
        Agregar ítem
      </Button>
    </div>
  );
}
