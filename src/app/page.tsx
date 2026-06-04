import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { PromoDaySection } from "@/components/dashboard/PromoDaySection";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <SummaryCards />
      <PromoDaySection />
    </div>
  );
}
