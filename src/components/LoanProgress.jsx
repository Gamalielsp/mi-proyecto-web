import { Progress } from "@/components/ui/progress";
import { BookOpen } from "lucide-react";

export default function LoanProgress({ loan }) {
  const progress = ((loan.totalDays - loan.daysLeft) / loan.totalDays) * 100;
  const urgent = loan.daysLeft <= 2;

  return (
    <div className="bg-card rounded-xl border border-border p-4 space-y-2">
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
          <BookOpen className="h-5 w-5 text-primary" />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="font-semibold text-sm text-foreground leading-tight">{loan.bookTitle}</h4>
          <p className="text-xs text-muted-foreground">{loan.author}</p>
        </div>
      </div>
      <div className="space-y-1">
        <div className="flex justify-between text-xs">
          <span className="text-muted-foreground">Préstamo: {loan.borrowDate}</span>
          <span className={`font-semibold ${urgent ? "text-destructive" : "text-foreground"}`}>
            {loan.daysLeft} días restantes
          </span>
        </div>
        <Progress value={progress} className={`h-2 ${urgent ? "[&>div]:bg-destructive" : ""}`} />
      </div>
    </div>
  );
}