import type { TransactionType } from "@prisma/client";

interface Props {
  type: TransactionType;
  className?: string;
}

export function TransactionDirectionIcon({ type, className }: Props) {
  const isIncome = type === "Ingreso";
  const color = isIncome ? "#16a34a" : "#dc2626";

  return (
    <svg
      data-testid={isIncome ? "icon-income" : "icon-expense"}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      className={className}
      aria-hidden
    >
      <polygon
        points={isIncome ? "8,2 14,14 2,14" : "8,14 14,2 2,2"}
        fill={color}
      />
    </svg>
  );
}
