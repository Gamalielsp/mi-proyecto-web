import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { BOOKS, CAREERS } from "@/lib/mockData";
import BookCard from "../components/BookCard";
import FolioPopup from "../components/FolioPopup";
import MobileNav from "../components/MobileNav";

export default function StudentDashboard() {
  const [search, setSearch] = useState("");
  const [career, setCareer] = useState("Todas");
  const [selectedBook, setSelectedBook] = useState(null);
  const [showFolio, setShowFolio] = useState(false);

  const filtered = BOOKS.filter((b) => {
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase());
    const matchCareer = career === "Todas" || b.career === career;
    return matchSearch && matchCareer;
  });

  const handleReserve = (book) => {
    setSelectedBook(book);
    setShowFolio(true);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-lg border-b border-border px-4 pt-4 pb-3">
        <h1 className="text-lg font-bold text-foreground mb-3">Catálogo de Libros</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por título o autor..."
            className="pl-10 h-11 bg-background"
          />
        </div>
        <div className="flex gap-2 mt-3 overflow-x-auto no-scrollbar">
          {CAREERS.map((c) => (
            <button
              key={c}
              onClick={() => setCareer(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                career === c ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </header>

      <main className="px-4 py-4 space-y-3 max-w-2xl mx-auto">
        {filtered.length === 0 ? (
          <p className="text-center text-muted-foreground py-12 text-sm">No se encontraron libros.</p>
        ) : (
          filtered.map((book) => <BookCard key={book.id} book={book} onReserve={handleReserve} />)
        )}
      </main>

      <FolioPopup open={showFolio} onClose={setShowFolio} book={selectedBook} />
      <MobileNav role="student" />
    </div>
  );
}