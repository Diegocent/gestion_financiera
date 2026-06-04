"use client";

import { useState } from "react";
import { MoreHorizontal } from "lucide-react";
import { TransactionEditDialog } from "@/components/ledger/TransactionEditDialog";
import type { TransactionWithRelations } from "@/types";
import { deleteTransaction } from "@/actions/transactions";
import { useTransactionStore } from "@/stores/useTransactionStore";
import { useAccountStore } from "@/stores/useAccountStore";
import { decimalToNumber } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { ERRORS } from "@/constants/errors";

interface Props {
  transaction: TransactionWithRelations;
}

export function LedgerRowActions({ transaction }: Props) {
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const removeOptimistic = useTransactionStore((s) => s.removeOptimistic);
  const decrementDebt = useAccountStore((s) => s.decrementDebt);

  const handleDelete = async () => {
    removeOptimistic(transaction.id);
    if (transaction.accountId && transaction.type === "Egreso") {
      decrementDebt(transaction.accountId, decimalToNumber(transaction.amount));
    }
    await deleteTransaction(transaction.id);
    setDeleteOpen(false);
  };

  return (
    <>
      <TransactionEditDialog
        transaction={transaction}
        open={editOpen}
        onOpenChange={setEditOpen}
      />
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Acciones">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={() => setEditOpen(true)}>
            Editar
          </DropdownMenuItem>
          <AlertDialogTrigger asChild>
            <DropdownMenuItem
              className="text-red-600"
              onSelect={(e) => e.preventDefault()}
            >
              Eliminar
            </DropdownMenuItem>
          </AlertDialogTrigger>
        </DropdownMenuContent>
      </DropdownMenu>
      <AlertDialogContent>
        <AlertDialogTitle>{ERRORS.DELETE_CONFIRM}</AlertDialogTitle>
        <div className="flex justify-end gap-2">
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete}>Eliminar</AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
    </>
  );
}
