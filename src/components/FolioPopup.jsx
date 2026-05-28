import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle, QrCode, Clock } from "lucide-react";

export default function FolioPopup({ open, onClose, book }) {
  const folio = "BIB-284751";
  const [seconds, setSeconds] = useState(3600);

  useEffect(() => {
    if (!open) return;
    const interval = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(interval);
  }, [open]);

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-sm mx-auto">
        <DialogHeader>
          <DialogTitle className="text-center">
            <CheckCircle className="h-10 w-10 text-green-500 mx-auto mb-2" />
            ¡Reserva Confirmada!
          </DialogTitle>
        </DialogHeader>

        <div className="text-center space-y-5 py-2">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Tu número de folio</p>
            <p className="text-3xl font-bold text-primary tracking-widest">{folio}</p>
          </div>

          <div className="mx-auto w-36 h-36 bg-muted rounded-xl flex items-center justify-center border-2 border-dashed border-border">
            <div className="text-center">
              <QrCode className="h-12 w-12 text-muted-foreground mx-auto" />
              <p className="text-[10px] text-muted-foreground mt-1">Código QR</p>
            </div>
          </div>

          <div className="bg-secondary rounded-xl p-3">
            <p className="text-xs text-muted-foreground mb-0.5">Tiempo restante para recoger</p>
            <div className="flex items-center justify-center gap-1 text-foreground">
              <Clock className="h-4 w-4" />
              <span className="text-xl font-bold tabular-nums">
                {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
              </span>
            </div>
          </div>

          {book && (
            <div className="text-left bg-muted rounded-lg p-3 text-sm">
              <p className="font-medium text-foreground">{book.title}</p>
              <p className="text-xs text-muted-foreground">{book.author}</p>
            </div>
          )}

          <p className="text-xs text-muted-foreground">Presenta este folio en ventanilla para recoger tu libro.</p>
          <Button onClick={() => onClose(false)} className="w-full">Entendido</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}