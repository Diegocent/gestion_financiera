"use client";

import { Button } from "@/components/ui/button";
import { ReportsPrintSection } from "@/components/reports/ReportsPrintSection";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="no-print flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold">Reportes y balances</h1>
        <Button variant="outline" onClick={() => window.print()}>
          Imprimir
        </Button>
      </div>
      <ReportsPrintSection />
    </div>
  );
}
