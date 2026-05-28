export const BOOKS = [
  { id: 1, title: "Cálculo de una Variable", author: "James Stewart", career: "Ingeniería", stock: 3, cover: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=200&h=300&fit=crop", isbn: "978-607-522-001" },
  { id: 2, title: "Fundamentos de Programación", author: "Luis Joyanes", career: "Sistemas", stock: 0, cover: "https://images.unsplash.com/photo-1515879218367-8466d910auj3?w=200&h=300&fit=crop", isbn: "978-607-522-002" },
  { id: 3, title: "Química Orgánica", author: "John McMurry", career: "Química", stock: 5, cover: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=200&h=300&fit=crop", isbn: "978-607-522-003" },
  { id: 4, title: "Resistencia de Materiales", author: "Ferdinand Singer", career: "Ingeniería", stock: 2, cover: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=200&h=300&fit=crop", isbn: "978-607-522-004" },
  { id: 5, title: "Administración Estratégica", author: "Fred R. David", career: "Administración", stock: 1, cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=200&h=300&fit=crop", isbn: "978-607-522-005" },
  { id: 6, title: "Ecuaciones Diferenciales", author: "Dennis Zill", career: "Ingeniería", stock: 4, cover: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=200&h=300&fit=crop", isbn: "978-607-522-006" },
  { id: 7, title: "Bases de Datos Relacionales", author: "Abraham Silberschatz", career: "Sistemas", stock: 2, cover: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=200&h=300&fit=crop", isbn: "978-607-522-007" },
  { id: 8, title: "Microeconomía", author: "Michael Parkin", career: "Administración", stock: 0, cover: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=200&h=300&fit=crop", isbn: "978-607-522-008" },
];

export const CAREERS = ["Todas", "Ingeniería", "Sistemas", "Química", "Administración"];

export const MY_LOANS = [
  { id: 1, bookTitle: "Cálculo de una Variable", author: "James Stewart", borrowDate: "2026-05-20", dueDate: "2026-06-03", daysLeft: 7, totalDays: 14 },
  { id: 2, bookTitle: "Resistencia de Materiales", author: "Ferdinand Singer", borrowDate: "2026-05-15", dueDate: "2026-05-29", daysLeft: 2, totalDays: 14 },
];

export const MY_HISTORY = [
  { id: 1, bookTitle: "Álgebra Lineal", author: "Stanley Grossman", returnDate: "2026-04-10", status: "devuelto" },
  { id: 2, bookTitle: "Física Universitaria", author: "Sears & Zemansky", returnDate: "2026-03-22", status: "devuelto" },
  { id: 3, bookTitle: "Termodinámica", author: "Yunus Çengel", returnDate: "2026-02-15", status: "devuelto" },
];

export const OVERDUE_ALERTS = [
  { id: 1, student: "Carlos Mendoza", matricula: "20210145", book: "Cálculo de una Variable", dueDate: "2026-05-20", daysOverdue: 7 },
  { id: 2, student: "Ana López", matricula: "20200389", book: "Química Orgánica", dueDate: "2026-05-22", daysOverdue: 5 },
  { id: 3, student: "Roberto Díaz", matricula: "20190567", book: "Bases de Datos Relacionales", dueDate: "2026-05-25", daysOverdue: 2 },
];

export const ALL_USERS = [
  { id: 1, name: "Carlos Mendoza", matricula: "20210145", career: "Ingeniería", role: "Alumno", activeLoans: 2 },
  { id: 2, name: "Ana López", matricula: "20200389", career: "Química", role: "Alumno", activeLoans: 1 },
  { id: 3, name: "Dr. Ricardo Fuentes", matricula: "P-00234", career: "Sistemas", role: "Profesor", activeLoans: 3 },
  { id: 4, name: "María García", matricula: "20220078", career: "Administración", role: "Alumno", activeLoans: 0 },
];

export const FOLIO_HISTORY = [
  { id: 1, folio: "BIB-284751", book: "Cálculo de una Variable", date: "2026-05-20", status: "recogido" },
  { id: 2, folio: "BIB-193842", book: "Álgebra Lineal", date: "2026-04-08", status: "expirado" },
  { id: 3, folio: "BIB-376510", book: "Física Universitaria", date: "2026-03-15", status: "recogido" },
];

export const USER_LOANS = {
  "20210145": [{ book: "Cálculo de una Variable", dueDate: "2026-06-03", daysLeft: 7 }, { book: "Resistencia de Materiales", dueDate: "2026-05-29", daysLeft: 2 }],
  "20200389": [{ book: "Química Orgánica", dueDate: "2026-06-10", daysLeft: 14 }],
  "P-00234": [{ book: "Bases de Datos Relacionales", dueDate: "2026-05-31", daysLeft: 4 }, { book: "Microeconomía", dueDate: "2026-06-05", daysLeft: 9 }, { book: "Ecuaciones Diferenciales", dueDate: "2026-06-07", daysLeft: 11 }],
  "20220078": [],
};

export const INVENTORY = [
  ...BOOKS.map(b => ({ ...b, status: b.stock > 0 ? "disponible" : "prestado", totalCopies: b.stock + 2 })),
];