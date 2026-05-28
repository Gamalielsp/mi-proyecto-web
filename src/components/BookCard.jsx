import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Clock } from "lucide-react";

export default function BookCard({ book, onReserve }) {
  const available = book.stock > 0;
  const [waitlistMsg, setWaitlistMsg] = useState(null);

  const handleWaitlist = () => {
    const place = Math.floor(Math.random() * 5) + 1;
    setWaitlistMsg(place);
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden flex gap-3 p-3 transition-shadow hover:shadow-md">
      <img
        src={book.cover}
        alt={book.title}
        className="w-20 h-28 rounded-lg object-cover flex-shrink-0 bg-muted"
        onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=200&h=300&fit=crop"; }}
      />
      <div className="flex flex-col flex-1 min-w-0 justify-between">
        <div>
          <h3 className="font-semibold text-sm text-foreground leading-tight line-clamp-2">{book.title}</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{book.author}</p>
          <Badge variant="secondary" className="mt-1.5 text-[10px]">{book.career}</Badge>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className={`text-xs font-medium ${available ? "text-green-600 dark:text-green-400" : "text-amber-600 dark:text-amber-400"}`}>
            {available ? `${book.stock} disponibles` : "Sin stock"}
          </span>
          {available ? (
            <Button size="sm" onClick={() => onReserve(book)} className="h-8 text-xs font-semibold px-4">Reservar</Button>
          ) : (
            <Button size="sm" onClick={handleWaitlist} className="h-8 text-xs font-semibold px-3 bg-amber-500 hover:bg-amber-600 text-white border-0">Lista de Espera</Button>
          )}

          <Dialog open={waitlistMsg !== null} onOpenChange={() => setWaitlistMsg(null)}>
            <DialogContent className="max-w-sm text-center">
              <div className="py-4 space-y-3">
                <div className="w-14 h-14 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mx-auto">
                  <Clock className="h-7 w-7 text-amber-500" />
                </div>
                <h3 className="font-bold text-foreground text-lg">Lista de Espera</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  No hay copias disponibles. Te hemos asignado el <span className="font-bold text-foreground">lugar #{waitlistMsg}</span> en la lista de espera. Te notificaremos cuando se libere.
                </p>
                <Button className="w-full mt-2" onClick={() => setWaitlistMsg(null)}>Entendido</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}