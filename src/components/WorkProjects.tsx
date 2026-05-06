import { Badge } from "@/components/ui/badge";

const projects = [
  {
    name: "Sistema CRM / SRM — Gestión Integral de Clientes y Proveedores",
    description:
      "Plataforma dual que centraliza la relación con clientes y proveedores. Incluye verificación automática de documentación legal, control de tarifarios, gestión de cobros, pagos y declaración tributaria. Integra módulo de cumplimiento antilavado con consulta automática de listas de sanciones nacionales e internacionales (OFAC, ONU).",
    impact: "Reducción de riesgo legal, eficiencia en onboarding y cumplimiento normativo automatizado.",
    tags: ["CRM", "SRM", "Compliance", "OFAC", "TypeScript", "Next.js"],
  },
  {
    name: "Sistema de Gestión y Mantenimiento de Flota Vehicular",
    description:
      "Plataforma de control integral para flota de vehículos blindados con KPIs de disponibilidad, alertas de mantenimiento preventivo y correctivo, historial de intervenciones y trazabilidad completa por unidad.",
    impact: "Reducción de tiempos de inmovilización y optimización del costo de mantenimiento.",
    tags: ["KPIs", "Mantenimiento", "Flota", "Dashboard"],
  },
  {
    name: "Sistema de Control de Remanentes de ATMs en Tiempo Real",
    description:
      "Monitoreo en tiempo real de los niveles de efectivo en cajeros automáticos de clientes, con alertas automáticas para reabastecimiento oportuno y optimización de rutas de reposición.",
    impact: "Eliminación de desabastecimientos y mejora en la planificación logística.",
    tags: ["Tiempo real", "ATM", "Alertas", "Logística"],
  },
  {
    name: "API de Autenticación Centralizada — Active Directory (SSO)",
    description:
      "API de integración con Active Directory para Single Sign-On: todos los usuarios de la organización se autentican con una única credencial en todos los sistemas de la empresa.",
    impact: "Eliminación de múltiples credenciales, reducción de incidentes de seguridad y simplificación de gestión de accesos.",
    tags: ["SSO", "Active Directory", "Seguridad", "API", "Node.js"],
  },
  {
    name: "Sistema de Control Transaccional Antilavado — UIF",
    description:
      "Sistema para detección automática de operaciones inusuales y sospechosas en transacciones de clientes, en cumplimiento de la normativa de la Unidad de Investigación Financiera (UIF) de Bolivia. Analiza patrones de comportamiento financiero y genera reportes regulatorios automáticos.",
    impact: "Cumplimiento legal ante la UIF y protección frente a riesgos de complicidad en actividades ilícitas.",
    tags: ["UIF", "Antilavado", "Compliance", "Fintech", "Análisis"],
  },
  {
    name: "Automatizaciones con IA y Python integradas a los sistemas",
    description:
      "Suite de automatizaciones con Python, PyAutoGUI y LLMs para agilizar procesos manuales en sistemas que no disponen de API o integración directa: bots RPA para sistemas legacy, generación automática de reportes, integración de modelos de lenguaje para análisis de datos no estructurados.",
    impact: "Reducción de horas de trabajo manual, eliminación de errores humanos y mayor velocidad en entrega de resultados a gerencia.",
    tags: ["Python", "PyAutoGUI", "RPA", "LLMs", "IA", "Legacy", "Automatización"],
  },
];

export default function WorkProjects() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <p className="text-xs tracking-[0.3em] uppercase font-semibold mb-3" style={{ color: "#D95F20" }}>
          Proyectos profesionales
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: "#0D2B55" }}>
          Sistemas de alto impacto
        </h2>
        <p className="text-sm mb-12" style={{ color: "#4A5568" }}>
          Los siguientes proyectos fueron desarrollados en entornos de alta criticidad. Por razones de
          confidencialidad corporativa, no se comparte código fuente ni información sensible.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-[#EDF0F4] p-6 hover:border-[#A8C4E0] transition-colors group"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-1 min-h-[1.5rem] rounded-full shrink-0 mt-0.5 bg-[#A8C4E0] group-hover:bg-[#D95F20] transition-colors duration-200" />
                <h3 className="text-sm font-bold leading-snug" style={{ color: "#0D2B55" }}>
                  {project.name}
                </h3>
              </div>

              <p className="text-sm leading-relaxed mb-4 ml-4" style={{ color: "#4A5568" }}>
                {project.description}
              </p>

              <div className="ml-4 mb-4 p-3 rounded" style={{ backgroundColor: "#EDF0F4" }}>
                <p className="text-xs font-semibold mb-1" style={{ color: "#D95F20" }}>
                  Impacto
                </p>
                <p className="text-xs leading-relaxed" style={{ color: "#4A5568" }}>
                  {project.impact}
                </p>
              </div>

              <div className="ml-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="text-[10px] bg-[#EDF0F4] text-[#4A5568]"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="ml-4 mt-4 flex items-center gap-1.5 text-xs" style={{ color: "#A8C4E0" }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
