export default function Education() {
  return (
    <section id="education" className="py-14 px-6 border-t border-[#EDF0F4]">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-wrap gap-x-12 gap-y-8 items-start">

          {/* Formación */}
          <div className="min-w-[200px]">
            <p className="text-[10px] tracking-[0.25em] uppercase font-semibold mb-3" style={{ color: "#D95F20" }}>
              Formación
            </p>
            <div className="space-y-2">
              <div>
                <p className="text-sm font-semibold" style={{ color: "#0D2B55" }}>Ingeniero de Sistemas</p>
                <p className="text-xs" style={{ color: "#4A5568" }}>UNANDES · 2023</p>
              </div>
              <div>
                <p className="text-sm font-semibold" style={{ color: "#0D2B55" }}>Bachiller en Humanidades</p>
                <p className="text-xs" style={{ color: "#4A5568" }}>Colegio Anglo Americano · 2018</p>
              </div>
            </div>
          </div>

          {/* Separador vertical */}
          <div className="hidden md:block w-px self-stretch" style={{ backgroundColor: "#EDF0F4" }} />

          {/* Certificaciones */}
          <div className="min-w-[240px]">
            <p className="text-[10px] tracking-[0.25em] uppercase font-semibold mb-3" style={{ color: "#D95F20" }}>
              Certificaciones
            </p>
            <div className="space-y-1.5">
              {[
                { name: "Experto en Laravel", issuer: "UPEA · Jun. 2024" },
                { name: "Excel & Copilot: Análisis con IA", issuer: "LinkedIn Learning · 2025" },
                { name: "Formación continua", issuer: "Platzi" },
              ].map((c) => (
                <div key={c.name} className="flex items-baseline gap-2">
                  <span className="w-1 h-1 rounded-full shrink-0 mt-1.5" style={{ backgroundColor: "#A8C4E0" }} />
                  <span className="text-xs" style={{ color: "#0D2B55" }}>{c.name}</span>
                  <span className="text-xs" style={{ color: "#A8C4E0" }}>— {c.issuer}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Separador vertical */}
          <div className="hidden md:block w-px self-stretch" style={{ backgroundColor: "#EDF0F4" }} />

          {/* Logros */}
          <div className="flex-1 min-w-[240px]">
            <p className="text-[10px] tracking-[0.25em] uppercase font-semibold mb-3" style={{ color: "#D95F20" }}>
              Logros
            </p>
            <div className="space-y-2">
              <div className="flex gap-2">
                <span className="text-[#D95F20] text-xs mt-0.5">★</span>
                <p className="text-xs leading-relaxed" style={{ color: "#4A5568" }}>
                  Calificación Excelente en evaluación de desempeño 2025 — ETV S.A.
                </p>
              </div>
              <div className="flex gap-2">
                <span className="text-[#D95F20] text-xs mt-0.5">★</span>
                <p className="text-xs leading-relaxed" style={{ color: "#4A5568" }}>
                  Progresión completa en ETV S.A.: Pasantía → Contraloría → Arquitecto de Software.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
