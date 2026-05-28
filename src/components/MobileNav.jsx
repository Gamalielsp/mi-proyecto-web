import { Link, useLocation } from "react-router-dom";
import { Search, BookOpen, Clock, LogOut, UserCircle } from "lucide-react";

export default function MobileNav({ role = "student" }) {
  const location = useLocation();

  const studentLinks = [
    { to: "/dashboard", icon: Search, label: "Catálogo" },
    { to: "/my-books", icon: BookOpen, label: "Mis Libros" },
    { to: "/my-profile", icon: UserCircle, label: "Mi Perfil" },
  ];

  const librarianLinks = [
    { to: "/librarian", icon: Search, label: "Folios" },
    { to: "/librarian/inventory", icon: BookOpen, label: "Inventario" },
    { to: "/librarian/alerts", icon: Clock, label: "Alertas" },
  ];

  const links = role === "librarian" ? librarianLinks : studentLinks;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border safe-area-bottom">
      <div className="flex items-center justify-around py-2">
        {links.map((link) => {
          const active = location.pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-colors ${
                active ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <link.icon className="h-5 w-5" />
              <span className="text-[10px] font-medium">{link.label}</span>
            </Link>
          );
        })}
        <Link
          to="/"
          className="flex flex-col items-center gap-0.5 px-3 py-1.5 text-muted-foreground"
        >
          <LogOut className="h-5 w-5" />
          <span className="text-[10px] font-medium">Salir</span>
        </Link>
      </div>
    </nav>
  );
}