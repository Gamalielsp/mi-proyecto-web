import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BookOpen, Sun, Moon } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [matricula, setMatricula] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("alumno");
  const [dark, setDark] = useState(false);

  const toggleTheme = () => {
    setDark(!dark);
    document.documentElement.classList.toggle("dark");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem("userRole", role);
    if (role === "bibliotecario") {
      navigate("/librarian");
    } else {
      navigate("/dashboard");
    }
  };

  const roles = [
    { value: "alumno", label: "Alumno" },
    { value: "profesor", label: "Profesor" },
    { value: "bibliotecario", label: "Bibliotecario" },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <button onClick={toggleTheme} className="absolute top-4 right-4 p-2 rounded-full bg-secondary text-secondary-foreground">
        {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </button>

      <div className="w-full max-w-sm space-y-8">
        <div className="text-center space-y-2">
          <div className="mx-auto w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-4">
            <BookOpen className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">Biblioteca Universitaria</h1>
          <p className="text-sm text-muted-foreground">Sistema de Gestión de Préstamos</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="flex gap-1 p-1 bg-secondary rounded-xl">
            {roles.map((r) => (
              <button
                key={r.value}
                type="button"
                onClick={() => setRole(r.value)}
                className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${
                  role === r.value
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <Label className="text-foreground">Matrícula / Número de Control</Label>
            <Input
              value={matricula}
              onChange={(e) => setMatricula(e.target.value)}
              placeholder="Ej: 20210145"
              className="h-12 bg-card border-border"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-foreground">Contraseña</Label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="h-12 bg-card border-border"
            />
          </div>

          <Button type="submit" className="w-full h-12 text-base font-semibold">
            Iniciar Sesión
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            ¿Olvidaste tu contraseña? <span className="text-primary cursor-pointer font-medium">Recuperar acceso</span>
          </p>
        </form>
      </div>
    </div>
  );
}