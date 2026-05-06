import { Badge } from "@/components/ui/badge";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden"
      style={{ backgroundColor: "#0D2B55" }}
    >
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#A8C4E0 1px, transparent 1px), linear-gradient(90deg, #A8C4E0 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Accent line */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1"
        style={{ backgroundColor: "#D95F20" }}
      />

      <div className="relative max-w-5xl mx-auto w-full py-32">
        <p
          className="text-sm tracking-[0.3em] uppercase mb-6 font-medium"
          style={{ color: "#A8C4E0" }}
        >
          Portfolio
        </p>

        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-4">
          Joshua
          <br />
          <span style={{ color: "#D95F20" }}>Solórzano</span>
        </h1>

        <p className="text-xl md:text-2xl font-light mt-4 mb-8" style={{ color: "#A8C4E0" }}>
          Desarrollador & Arquitecto de Software
        </p>

        <p className="text-base max-w-xl leading-relaxed mb-10" style={{ color: "#EDF0F4", opacity: 0.75 }}>
          Ingeniero de Sistemas con +5 años de experiencia construyendo sistemas
          escalables, optimizando procesos y liderando proyectos de innovación
          tecnológica con impacto medible en el negocio.
        </p>

        <div className="flex flex-wrap gap-2 mb-12">
          {["Next.js", "TypeScript", "Microservicios", "IA & Automatización", "Arquitectura de Software"].map(
            (tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="border-[#A8C4E0]/30 text-[#A8C4E0] text-xs tracking-wide"
              >
                {tag}
              </Badge>
            )
          )}
        </div>

        <div className="flex items-center gap-6">
          <a
            href="#experience"
            className="inline-flex items-center px-6 py-3 rounded text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#D95F20" }}
          >
            Ver experiencia
          </a>
          <a
            href="#contact"
            className="text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
            style={{ color: "#A8C4E0" }}
          >
            Contactar →
          </a>
        </div>

        <div className="mt-20 flex items-center gap-8 text-sm" style={{ color: "#A8C4E0", opacity: 0.6 }}>
          <span>La Paz, Bolivia</span>
          <span className="w-px h-4 bg-current opacity-40" />
          <span>+591 72509387</span>
          <span className="w-px h-4 bg-current opacity-40" />
          <span>Disponible para proyectos</span>
        </div>
      </div>
    </section>
  );
}
