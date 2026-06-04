import type { SortKey } from "@/hooks/useLedgerTable";

interface Props {
  sortKey: SortKey;
  sortDir: "asc" | "desc";
  onSort: (key: SortKey) => void;
}

const columns: { key: SortKey; label: string }[] = [
  { key: "title", label: "Título" },
  { key: "category", label: "Categoría" },
  { key: "amount", label: "Monto" },
  { key: "date", label: "Fecha" },
];

export function LedgerTableHeader({ sortKey, sortDir, onSort }: Props) {
  return (
    <thead className="hidden md:table-header-group border-b bg-gray-50">
      <tr>
        <th className="w-10 p-3" />
        {columns.map((col) => (
          <th key={col.key} className="p-3 text-left text-sm font-medium">
            <button
              type="button"
              data-sort-key={col.key}
              onClick={() => onSort(col.key)}
              className="hover:text-teal-600"
            >
              {col.label}
              {sortKey === col.key ? (sortDir === "asc" ? " ↑" : " ↓") : ""}
            </button>
          </th>
        ))}
        <th className="p-3 text-right text-sm">Acciones</th>
      </tr>
    </thead>
  );
}
