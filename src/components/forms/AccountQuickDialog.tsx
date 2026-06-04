"use client";

import { useState } from "react";
import { AccountType } from "@prisma/client";
import { createAccount } from "@/actions/accounts";
import { useAccountStore } from "@/stores/useAccountStore";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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

export function AccountQuickDialog() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [type, setType] = useState<AccountType>(AccountType.Tarjeta);
  const addAccount = useAccountStore((s) => s.addAccount);

  const handleCreate = async () => {
    if (!name.trim()) return;
    const acc = await createAccount({ name: name.trim(), type });
    addAccount(acc);
    setName("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button type="button" variant="outline" size="sm">
          Agregar tarjeta
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Nueva cuenta / tarjeta</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label>Nombre</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="tc atlas"
            />
          </div>
          <div>
            <Label>Tipo</Label>
            <Select value={type} onValueChange={(v) => setType(v as AccountType)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Efectivo">Efectivo</SelectItem>
                <SelectItem value="Tarjeta">Tarjeta</SelectItem>
                <SelectItem value="Prestamo">Préstamo</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={handleCreate}>Guardar</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
