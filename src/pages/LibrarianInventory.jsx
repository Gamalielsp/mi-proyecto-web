import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Search, Pencil } from "lucide-react";
import { INVENTORY, ALL_USERS, CAREERS } from "@/lib/mockData";
import MobileNav from "../components/MobileNav";

function BooksTable({ books }) {
  return (
    <div className="space-y-2">
      {books.map((b) => (
        <div key={b.id} className="bg-card rounded-xl border border-border p-3 flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">{b.title}</p>
            <p className="text-xs text-muted-foreground">{b.author} · {b.totalCopies} copias</p>
          </div>
          <Badge variant={b.stock > 0 ? "secondary" : "destructive"} className="text-[10px] flex-shrink-0">
            {b.stock > 0 ? `${b.stock} disp.` : "Agotado"}
          </Badge>
          <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
            <Pencil className="h-3.5 w-3.5" />
          </Button>
        </div>
      ))}
    </div>
  );
}

function UsersTable({ users }) {
  return (
    <div className="space-y-2">
      {users.map((u) => (
        <div key={u.id} className="bg-card rounded-xl border border-border p-3 flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">{u.name}</p>
            <p className="text-xs text-muted-foreground">{u.matricula} · {u.career} · {u.role}</p>
          </div>
          <Badge variant="secondary" className="text-[10px] flex-shrink-0">{u.activeLoans} prést.</Badge>
          <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
            <Pencil className="h-3.5 w-3.5" />
          </Button>
        </div>
      ))}
    </div>
  );
}

export default function LibrarianInventory() {
  const [search, setSearch] = useState("");
  const [books, setBooks] = useState(INVENTORY);
  const [users, setUsers] = useState(ALL_USERS);
  const [showBookModal, setShowBookModal] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [newBook, setNewBook] = useState({ title: "", author: "", career: "", isbn: "", stock: "" });
  const [newUser, setNewUser] = useState({ name: "", matricula: "", career: "", role: "Alumno", email: "" });

  const handleAddBook = (e) => {
    e.preventDefault();
    setBooks([...books, { ...newBook, id: Date.now(), stock: Number(newBook.stock), totalCopies: Number(newBook.stock), status: Number(newBook.stock) > 0 ? "disponible" : "prestado" }]);
    setNewBook({ title: "", author: "", career: "", isbn: "", stock: "" });
    setShowBookModal(false);
  };

  const handleAddUser = (e) => {
    e.preventDefault();
    setUsers([...users, { ...newUser, id: Date.now(), activeLoans: 0 }]);
    setNewUser({ name: "", matricula: "", career: "", role: "Alumno", email: "" });
    setShowUserModal(false);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-lg border-b border-border px-4 py-4">
        <h1 className="text-lg font-bold text-foreground">Inventario y Usuarios</h1>
      </header>

      <main className="px-4 py-4 max-w-2xl mx-auto">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar..." className="pl-10 h-11 bg-card" />
        </div>

        <Tabs defaultValue="books">
          <TabsList className="w-full mb-4">
            <TabsTrigger value="books" className="flex-1">Libros</TabsTrigger>
            <TabsTrigger value="users" className="flex-1">Usuarios</TabsTrigger>
          </TabsList>

          <TabsContent value="books">
            <div className="flex justify-end mb-3">
              <Button size="sm" className="h-9" onClick={() => setShowBookModal(true)}><Plus className="h-4 w-4 mr-1" /> Agregar Libro</Button>
            </div>
            <BooksTable books={books.filter((b) => b.title.toLowerCase().includes(search.toLowerCase()))} />
          </TabsContent>

          <TabsContent value="users">
            <div className="flex justify-end mb-3">
              <Button size="sm" className="h-9" onClick={() => setShowUserModal(true)}><Plus className="h-4 w-4 mr-1" /> Dar de Alta</Button>
            </div>
            <UsersTable users={users.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()))} />
          </TabsContent>
        </Tabs>
      </main>

      {/* Modal Agregar Libro */}
      <Dialog open={showBookModal} onOpenChange={setShowBookModal}>
        <DialogContent className="max-w-sm">
          <DialogHeader><DialogTitle>Agregar Libro</DialogTitle></DialogHeader>
          <form onSubmit={handleAddBook} className="space-y-3">
            <div className="space-y-1">
              <Label>Título</Label>
              <Input required value={newBook.title} onChange={(e) => setNewBook({ ...newBook, title: e.target.value })} placeholder="Nombre del libro" />
            </div>
            <div className="space-y-1">
              <Label>Autor</Label>
              <Input required value={newBook.author} onChange={(e) => setNewBook({ ...newBook, author: e.target.value })} placeholder="Nombre del autor" />
            </div>
            <div className="space-y-1">
              <Label>Carrera</Label>
              <Select value={newBook.career} onValueChange={(v) => setNewBook({ ...newBook, career: v })}>
                <SelectTrigger><SelectValue placeholder="Seleccionar carrera" /></SelectTrigger>
                <SelectContent>
                  {CAREERS.filter(c => c !== "Todas").map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label>ISBN</Label>
              <Input value={newBook.isbn} onChange={(e) => setNewBook({ ...newBook, isbn: e.target.value })} placeholder="978-xxx-xxx" />
            </div>
            <div className="space-y-1">
              <Label>Número de Copias</Label>
              <Input required type="number" min="1" value={newBook.stock} onChange={(e) => setNewBook({ ...newBook, stock: e.target.value })} placeholder="Ej: 3" />
            </div>
            <div className="flex gap-2 pt-2">
              <Button type="button" variant="outline" className="flex-1" onClick={() => setShowBookModal(false)}>Cancelar</Button>
              <Button type="submit" className="flex-1">Agregar</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Modal Dar de Alta Usuario */}
      <Dialog open={showUserModal} onOpenChange={setShowUserModal}>
        <DialogContent className="max-w-sm">
          <DialogHeader><DialogTitle>Dar de Alta Usuario</DialogTitle></DialogHeader>
          <form onSubmit={handleAddUser} className="space-y-3">
            <div className="space-y-1">
              <Label>Nombre Completo</Label>
              <Input required value={newUser.name} onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} placeholder="Nombre completo" />
            </div>
            <div className="space-y-1">
              <Label>Matrícula / N° de Control</Label>
              <Input required value={newUser.matricula} onChange={(e) => setNewUser({ ...newUser, matricula: e.target.value })} placeholder="Ej: 20240001" />
            </div>
            <div className="space-y-1">
              <Label>Rol</Label>
              <Select value={newUser.role} onValueChange={(v) => setNewUser({ ...newUser, role: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Alumno">Alumno</SelectItem>
                  <SelectItem value="Profesor">Profesor</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label>Carrera</Label>
              <Select value={newUser.career} onValueChange={(v) => setNewUser({ ...newUser, career: v })}>
                <SelectTrigger><SelectValue placeholder="Seleccionar carrera" /></SelectTrigger>
                <SelectContent>
                  {CAREERS.filter(c => c !== "Todas").map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label>Correo Institucional</Label>
              <Input type="email" value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} placeholder="correo@universidad.edu.mx" />
            </div>
            <div className="flex gap-2 pt-2">
              <Button type="button" variant="outline" className="flex-1" onClick={() => setShowUserModal(false)}>Cancelar</Button>
              <Button type="submit" className="flex-1">Dar de Alta</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <MobileNav role="librarian" />
    </div>
  );
}