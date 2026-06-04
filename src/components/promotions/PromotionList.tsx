"use client";

import Image from "next/image";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { usePromoStore } from "@/stores/usePromoStore";
import { WEEKDAY_LABELS } from "@/constants/app";
import { Card, CardContent } from "@/components/ui/card";

export function PromotionList() {
  const promotions = usePromoStore((s) => s.promotions);

  if (promotions.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">No hay promociones registradas.</p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {promotions.map((p) => (
        <Card key={p.id}>
          <CardContent className="flex gap-4 p-4">
            {p.logoUrl ? (
              <Image
                src={p.logoUrl}
                alt={p.storeName}
                width={48}
                height={48}
                className="rounded"
                unoptimized
              />
            ) : (
              <div className="flex h-12 w-12 items-center justify-center rounded bg-teal-100 text-teal-700 font-bold">
                {p.storeName[0]}
              </div>
            )}
            <div className="flex-1">
              <p className="font-semibold">{p.storeName}</p>
              <p className="text-xs text-teal-600">{p.category.name}</p>
              <p className="mt-1 text-sm">{p.detail}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                {p.activeDays.map((d) => WEEKDAY_LABELS[d]).join(", ")}
              </p>
              <p className="text-xs text-muted-foreground">
                {format(new Date(p.startDate), "dd/MM/yyyy", { locale: es })} —{" "}
                {format(new Date(p.endDate), "dd/MM/yyyy", { locale: es })}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
