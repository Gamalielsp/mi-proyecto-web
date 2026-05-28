import { MY_LOANS, MY_HISTORY, FOLIO_HISTORY } from "@/lib/mockData";
import LoanProgress from "../components/LoanProgress";
import MobileNav from "../components/MobileNav";
import { CheckCircle, AlertTriangle, Ticket } from "lucide-react";

export default function MyBooks() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-lg border-b border-border px-4 py-4">
        <h1 className="text-lg font-bold text-foreground">Mis Libros</h1>
      </header>

      <main className="px-4 py-4 space-y-6 max-w-2xl mx-auto">
        {MY_LOANS.some(l => l.daysLeft <= 2) && (
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-300 dark:border-amber-700 rounded-xl p-3 flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">¡Devolución próxima!</p>
              <p className="text-xs text-amber-700 dark:text-amber-400 mt-0.5">
                {MY_LOANS.filter(l => l.daysLeft <= 2).map(l => `"${l.bookTitle}" vence en ${l.daysLeft} día${l.daysLeft === 1 ? "" : "s"}`).join(" · ")}
              </p>
            </div>
          </div>
        )}
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Préstamos Activos</h2>
          <div className="space-y-3">
            {MY_LOANS.map((loan) => (
              <LoanProgress key={loan.id} loan={loan} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Mis Folios</h2>
          <div className="space-y-2">
            {FOLIO_HISTORY.map((f) => (
              <div key={f.id} className="bg-card rounded-xl border border-border p-3 flex items-center gap-3">
                <Ticket className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-foreground font-mono">{f.folio}</p>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      f.status === "recogido" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : "bg-muted text-muted-foreground"
                    }`}>{f.status}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{f.book} · {f.date}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Historial de Devoluciones</h2>
          <div className="space-y-2">
            {MY_HISTORY.map((item) => (
              <div key={item.id} className="bg-card rounded-xl border border-border p-3 flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground">{item.bookTitle}</p>
                  <p className="text-xs text-muted-foreground">{item.author} · Devuelto: {item.returnDate}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <MobileNav role="student" />
    </div>
  );
}