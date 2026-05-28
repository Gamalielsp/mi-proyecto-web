import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, BookOpen, AlertTriangle } from "lucide-react";
import { ALL_USERS, USER_LOANS } from "@/lib/mockData";

export default function StudentSearchPanel() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    const user = ALL_USERS.find(
      (u) => u.name.toLowerCase().includes(q) || u.matricula.toLowerCase().includes(q)
    );
    if (user) {
      setResult({ user, loans: USER_LOANS[user.matricula] || [] });
      setNotFound(false);
    } else {
      setResult(null);
      setNotFound(true);
    }
  };

  return (
    <div className="space-y-3">
      <form onSubmit={handleSearch} className="flex gap-2">
        <Input
          value={query}
          onChange={(e) => { setQuery(e.target.value); setResult(null); setNotFound(false); }}
          placeholder="Nombre o matrícula del alumno…"
          className="flex-1"
        />
        <Button type="submit" size="icon"><Search className="h-4 w-4" /></Button>
      </form>

      {notFound && (
        <p className="text-sm text-muted-foreground text-center py-2">No se encontró ningún usuario con ese criterio.</p>
      )}

      {result && (
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-border bg-muted/40">
            <p className="font-semibold text-foreground">{result.user.name}</p>
            <p className="text-xs text-muted-foreground">{result.user.matricula} · {result.user.career} · {result.user.role}</p>
          </div>
          {result.loans.length === 0 ? (
            <p className="text-sm text-muted-foreground px-4 py-3">Sin préstamos activos.</p>
          ) : (
            <div className="divide-y divide-border">
              {result.loans.map((loan, i) => (
                <div key={i} className="px-4 py-3 flex items-center gap-3">
                  <BookOpen className="h-4 w-4 text-primary flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{loan.book}</p>
                    <p className="text-xs text-muted-foreground">Vence: {loan.dueDate}</p>
                  </div>
                  {loan.daysLeft <= 2 && (
                    <div className="flex items-center gap-1 text-amber-500">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      <span className="text-[10px] font-bold">{loan.daysLeft}d</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}