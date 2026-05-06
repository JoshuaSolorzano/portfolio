import { Badge } from "@/components/ui/badge";

const jobs = [
  {
    role: "Analista de Desarrollo & Arquitectura de Software",
    company: "ETV S.A.",
    location: "La Paz, Bolivia",
    period: "2025 — Actualidad",
    current: true,
    highlights: [
      "Diseño de arquitecturas de microservicios y monolíticas para sistemas críticos 24/7.",
      "Liderazgo técnico en innovación: propuestas con análisis ROI presentadas ante comité directivo.",
      "Automatización de procesos con IA, Python y PyAutoGUI en sistemas legacy sin API disponible.",
    ],
    tags: ["Next.js", "TypeScript", "Microservicios", "Python", "IA"],
  },
  {
    role: "Analista de Contraloría Nacional",
    company: "ETV S.A.",
    location: "La Paz, Bolivia",
    period: "2022 — 2024",
    current: false,
    highlights: [
      "Centralización y análisis predictivo de operaciones mediante SQL e INFORMIX.",
      "Informes de gestión con métricas operativas para toma de decisiones gerenciales.",
    ],
    tags: ["SQL", "INFORMIX", "Power BI", "ERP"],
  },
  {
    role: "Project Manager & Programador",
    company: "INBOLNEF",
    location: "La Paz, Bolivia — Consultoría",
    period: "Sep. 2022 — Ene. 2023",
    current: false,
    isConsultancy: true,
    highlights: [
      "Análisis, desarrollo y entrega de sistema web de gestión de inventario hospitalario.",
    ],
    tags: ["Consultoría", "Web App", "PM"],
  },
  {
    role: "Operador de Sistemas y TI",
    company: "ETV S.A.",
    location: "La Paz, Bolivia — Pasantía",
    period: "2021 — 2022",
    current: false,
    highlights: [
      "Monitoreo de +45 servidores con PRTG y participación en implementación de sistema de facturación en línea.",
    ],
    tags: ["Servidores", "PRTG", "INFORMIX"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6" style={{ backgroundColor: "#EDF0F4" }}>
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase font-semibold mb-3" style={{ color: "#D95F20" }}>
              Trayectoria
            </p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "#0D2B55" }}>
              Experiencia profesional
            </h2>
          </div>
          <a
            href="/cv-joshua-solorzano.pdf"
            download
            className="inline-flex items-center gap-2 px-4 py-2 rounded border text-sm font-medium transition-colors hover:bg-[#0D2B55] hover:text-white hover:border-[#0D2B55]"
            style={{ borderColor: "#0D2B55", color: "#0D2B55" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Descargar CV
          </a>
        </div>

        <div className="relative">
          <div
            className="absolute left-0 top-0 bottom-0 w-px hidden md:block"
            style={{ backgroundColor: "#A8C4E0" }}
          />

          <div className="space-y-6">
            {jobs.map((job, idx) => (
              <div key={idx} className="md:pl-8 relative">
                <div
                  className="hidden md:block absolute left-0 top-2 w-2 h-2 rounded-full -translate-x-[3.5px]"
                  style={{ backgroundColor: job.current ? "#D95F20" : "#A8C4E0" }}
                />

                <div className="bg-white rounded-lg p-5 border border-[#EDF0F4] hover:border-[#A8C4E0] transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-0.5">
                        <h3 className="text-sm font-bold" style={{ color: "#0D2B55" }}>
                          {job.role}
                        </h3>
                        {job.current && (
                          <span
                            className="text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide text-white"
                            style={{ backgroundColor: "#D95F20" }}
                          >
                            Actual
                          </span>
                        )}
                        {job.isConsultancy && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide text-[#4A5568] bg-[#EDF0F4]">
                            Freelance
                          </span>
                        )}
                      </div>
                      <p className="text-xs" style={{ color: "#4A5568" }}>
                        {job.company} · {job.location}
                      </p>
                    </div>
                    <span className="text-xs tabular-nums" style={{ color: "#A8C4E0" }}>
                      {job.period}
                    </span>
                  </div>

                  <ul className="space-y-1.5 mb-3">
                    {job.highlights.map((h, i) => (
                      <li key={i} className="flex gap-2 text-xs leading-relaxed" style={{ color: "#4A5568" }}>
                        <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: "#D95F20" }} />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {job.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-[11px] border-[#A8C4E0]/50 text-[#4A5568]">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
