"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { PromotionForm } from "@/components/promotions/PromotionForm";
import { PromotionList } from "@/components/promotions/PromotionList";

export default function PromotionsPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold">Promociones</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>Añadir promoción</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nueva promoción</DialogTitle>
            </DialogHeader>
            <PromotionForm onSuccess={() => setOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>
      <PromotionList />
    </div>
  );
}
