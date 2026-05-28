import MobileNav from "../components/MobileNav";
import { User, Mail, Hash, BookOpen, GraduationCap, CreditCard } from "lucide-react";

const STUDENT_PROFILE = {
  role: "alumno",
  fullName: "Carlos Mendoza Reyes",
  matricula: "20210145",
  curp: "MERC010304HDFNYN04",
  career: "Ingeniería en Sistemas Computacionales",
  semester: 8,
  email: "carlos.mendoza@universidad.edu.mx",
};

const PROFESSOR_PROFILE = {
  role: "profesor",
  fullName: "Dr. Ricardo Fuentes Barrera",
  numControl: "P-00234",
  curp: "FUBR750912HDFRRN09",
  career: "Sistemas Computacionales",
  email: "r.fuentes@universidad.edu.mx",
};

function Field({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-border last:border-0">
      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium text-foreground mt-0.5">{value}</p>
      </div>
    </div>
  );
}

export default function MyProfile() {
  // Detectar rol desde localStorage (seteado en Login)
  const role = localStorage.getItem("userRole") || "alumno";
  const profile = role === "profesor" ? PROFESSOR_PROFILE : STUDENT_PROFILE;

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-lg border-b border-border px-4 py-4">
        <h1 className="text-lg font-bold text-foreground">Mi Perfil</h1>
      </header>

      <main className="px-4 py-6 max-w-2xl mx-auto space-y-5">
        {/* Avatar */}
        <div className="flex flex-col items-center gap-3 py-4">
          <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center">
            <span className="text-3xl font-bold text-primary-foreground">
              {profile.fullName.charAt(0)}
            </span>
          </div>
          <div className="text-center">
            <p className="font-bold text-foreground text-lg">{profile.fullName}</p>
            <span className="text-xs font-medium bg-primary/10 text-primary px-3 py-1 rounded-full capitalize">
              {profile.role}
            </span>
          </div>
        </div>

        {/* Datos */}
        <div className="bg-card rounded-2xl border border-border px-4">
          <Field icon={User} label="Nombre Completo" value={profile.fullName} />
          {role === "alumno" ? (
            <>
              <Field icon={Hash} label="Matrícula" value={profile.matricula} />
              <Field icon={CreditCard} label="CURP" value={profile.curp} />
              <Field icon={BookOpen} label="Carrera" value={profile.career} />
              <Field icon={GraduationCap} label="Semestre" value={`${profile.semester}° Semestre`} />
            </>
          ) : (
            <>
              <Field icon={Hash} label="Número de Control" value={profile.numControl} />
              <Field icon={CreditCard} label="CURP" value={profile.curp} />
              <Field icon={BookOpen} label="Carrera Adscrita" value={profile.career} />
            </>
          )}
          <Field icon={Mail} label="Correo Institucional" value={profile.email} />
        </div>
      </main>

      <MobileNav role="student" />
    </div>
  );
}