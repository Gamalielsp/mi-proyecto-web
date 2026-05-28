import { OVERDUE_ALERTS } from "@/lib/mockData";
import AlertCard from "../components/AlertCard";
import MobileNav from "../components/MobileNav";
import { AlertTriangle } from "lucide-react";

export default function LibrarianAlerts() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-lg border-b border-border px-4 py-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          <h1 className="text-lg font-bold text-foreground">Alertas de Retraso</h1>
        </div>
      </header>

      <main className="px-4 py-4 space-y-3 max-w-2xl mx-auto">
        {OVERDUE_ALERTS.map((a) => <AlertCard key={a.id} alert={a} />)}
      </main>

      <MobileNav role="librarian" />
    </div>
  );
}