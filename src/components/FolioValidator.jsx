import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CheckCircle, Search } from "lucide-react";

export default function FolioValidator() {
  const [folio, setFolio] = useState("");
  const [validated, setValidated] = useState(false);

  const mockResult = {
    student: "Carlos Mendoza",
    matricula: "20210145",
    career: "Ingeniería",
    book: "Cálculo de una Variable",
    author: "James Stewart",
    isbn: "978-607-522-001",
  };

  const handleValidate = () => {
    if (folio.trim()) setValidated(true);
  };

  const handleConfirm = () => {
    setValidated(false);
    setFolio("");
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          value={folio}
          onChange={(e) => { setFolio(e.target.value); setValidated(false); }}
          placeholder="Ingresar Folio de Reserva"
          className="h-12 text-base bg-card"
        />
        <Button onClick={handleValidate} className="h-12 px-5">
          <Search className="h-4 w-4 mr-1" /> Validar
        </Button>
      </div>

      {validated && (
        <div className="bg-card rounded-xl border border-border p-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
            <CheckCircle className="h-5 w-5" />
            <span className="text-sm font-semibold">Folio válido</span>
          </div>
          <div className="grid grid-cols-2 gap-y-2 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Alumno</p>
              <p className="font-medium text-foreground">{mockResult.student}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Matrícula</p>
              <p className="font-medium text-foreground">{mockResult.matricula}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Libro</p>
              <p className="font-medium text-foreground">{mockResult.book}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">ISBN</p>
              <p className="font-medium text-foreground">{mockResult.isbn}</p>
            </div>
          </div>
          <Button onClick={handleConfirm} className="w-full h-11 font-semibold">
            Confirmar Entrega
          </Button>
        </div>
      )}
    </div>
  );
}