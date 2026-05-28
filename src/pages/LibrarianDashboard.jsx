import FolioValidator from "../components/FolioValidator";
import StudentSearchPanel from "../components/StudentSearchPanel";
import AlertCard from "../components/AlertCard";
import MobileNav from "../components/MobileNav";
import { OVERDUE_ALERTS } from "@/lib/mockData";

export default function LibrarianDashboard() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-lg border-b border-border px-4 py-4">
        <h1 className="text-lg font-bold text-foreground">Panel del Bibliotecario</h1>
        <p className="text-xs text-muted-foreground">Recepción y validación de folios</p>
      </header>

      <main className="px-4 py-4 space-y-6 max-w-2xl mx-auto">
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Buscar Usuario</h2>
          <StudentSearchPanel />
        </section>

        <section>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Recepción de Folio</h2>
          <FolioValidator />
        </section>

        <section>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Alertas de Retraso ({OVERDUE_ALERTS.length})
          </h2>
          <div className="space-y-3">
            {OVERDUE_ALERTS.map((a) => <AlertCard key={a.id} alert={a} />)}
          </div>
        </section>
      </main>

      <MobileNav role="librarian" />
    </div>
  );
}