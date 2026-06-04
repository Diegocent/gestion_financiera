"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { usePromoStore } from "@/stores/usePromoStore";
import { Card, CardContent } from "@/components/ui/card";

export function PromoDaySection() {
  const promos = usePromoStore((s) => s.activeToday());

  if (promos.length === 0) {
    return (
      <section>
        <h2 className="mb-3 text-lg font-semibold">Promociones del día</h2>
        <p className="text-sm text-muted-foreground">No hay promociones activas hoy.</p>
      </section>
    );
  }

  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold">Promociones del día</h2>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex gap-3 overflow-x-auto pb-2"
      >
        {promos.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="min-w-[200px] shrink-0"
          >
            <Card className="border-teal-100">
              <CardContent className="flex gap-3 p-4">
                {p.logoUrl ? (
                  <Image
                    src={p.logoUrl}
                    alt={p.storeName}
                    width={40}
                    height={40}
                    className="rounded object-cover"
                    unoptimized
                  />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded bg-teal-100 text-teal-700 text-xs font-bold">
                    {p.storeName.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="font-medium text-sm">{p.storeName}</p>
                  <p className="text-xs text-muted-foreground line-clamp-2">{p.detail}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
