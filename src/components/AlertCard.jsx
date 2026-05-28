import { AlertTriangle } from "lucide-react";

export default function AlertCard({ alert }) {
  return (
    <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 space-y-1">
      <div className="flex items-center gap-2">
        <AlertTriangle className="h-4 w-4 text-destructive flex-shrink-0" />
        <span className="text-sm font-semibold text-destructive">{alert.daysOverdue} días de retraso</span>
      </div>
      <p className="text-sm font-medium text-foreground">{alert.book}</p>
      <p className="text-xs text-muted-foreground">
        {alert.student} — {alert.matricula} · Vencimiento: {alert.dueDate}
      </p>
    </div>
  );
}