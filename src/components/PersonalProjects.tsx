import { Badge } from "@/components/ui/badge";

const projects = [
  {
    name: "Mobile Shop POS System",
    description:
      "Sistema completo de punto de venta y gestión para tiendas de celulares. Arquitectura multi-tenant con cuatro roles independientes (Cashier, Admin, Super Admin, Mega Admin), cada uno con su propio guard de autenticación y middleware de protección.",
    highlights: [
      "POS con búsqueda de productos, descuentos, impresión de facturas y seguimiento por IMEI",
      "Gestión de garantías, órdenes de reparación, repuestos y pagos",
      "Reportes exportables en Excel/PDF: ventas, inventario, ingresos y descuentos por tienda",
      "48 migraciones, 25+ modelos Eloquent, 60+ controllers organizados por rol",
    ],
    tags: ["PHP", "Laravel", "MySQL"],
    github: "https://github.com/JoshuaSolorzano/mobile-shop-pos",
    demo: null,
    status: "open-source",
  },
  {
    name: "FacturasIA",
    description:
      "SaaS que automatiza la transcripción de facturas bolivianas con IA. Sube una imagen o PDF y obtén los datos estructurados listos para el SIN (Servicio de Impuestos Nacionales) en segundos, usando visión artificial con Llama 4.",
    highlights: [
      "Extracción automática de NIT, razón social, código de autorización, IVA y totales",
      "Exporta libros de compras/ventas en formato Excel compatible con SIAT",
      "Procesamiento asíncrono con Celery + Redis — las imágenes se eliminan a las 24h",
      "Multi-empresa con sistema de cuotas, planes de suscripción y panel de administración",
    ],
    tags: ["Python", "FastAPI", "PostgreSQL", "AI", "Celery", "Redis", "Groq", "Llama 4"],
    github: "https://github.com/JoshuaSolorzano/facturas-ia",
    demo: null,
    status: "open-source",
  },
  {
    name: "TallerPro — ERP para Talleres Mecánicos",
    description:
      "Sistema ERP multi-tenant completo para talleres mecánicos. Administra órdenes de trabajo, inventario, POS, CRM, agenda, facturación y reportes — con arquitectura multi-empresa y multi-sucursal.",
    highlights: [
      "Ciclo completo de órdenes: recepción → diagnóstico → proceso → entrega con descuento automático de inventario",
      "POS con validación de stock en tiempo real, múltiples métodos de pago y arqueo de caja",
      "CRM 360°: segmentación automática (VIP, Frecuente, Inactivo) y alertas de retención",
      "7 roles (Super Admin a Cajero), JWT HTTP-only, anti fuerza bruta y auditoría completa",
    ],
    tags: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma"],
    github: "https://github.com/JoshuaSolorzano/taller-mecanico-erp",
    demo: null,
    status: "open-source",
  },
  {
    name: "BarberOS",
    description:
      "SaaS multi-tenant para barberías bolivianas. Los clientes reservan citas conversando con un bot de WhatsApp con IA (Llama 4), mientras la agenda se actualiza en tiempo real vía Supabase Realtime.",
    highlights: [
      "Bot de WhatsApp con IA: reservas, consultas de disponibilidad y cancelaciones en lenguaje natural",
      "Agenda en tiempo real con columnas por barbero y actualizaciones instantáneas",
      "CRM con historial de clientes, programa de lealtad automático y check-in para walk-ins",
      "PWA instalable, reportes financieros con gráficas y gestión multi-barbería",
    ],
    tags: ["Next.js", "TypeScript", "Supabase", "WhatsApp API", "Groq", "PWA"],
    github: "https://github.com/JoshuaSolorzano/barberos-app",
    demo: null,
    status: "open-source",
  },
];

export default function PersonalProjects() {
  return (
    <section id="projects" className="py-24 px-6" style={{ backgroundColor: "#EDF0F4" }}>
      <div className="max-w-5xl mx-auto">
        <p className="text-xs tracking-[0.3em] uppercase font-semibold mb-3" style={{ color: "#D95F20" }}>
          Proyectos personales
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: "#0D2B55" }}>
          Open source & side projects
        </h2>
        <p className="text-sm mb-12" style={{ color: "#4A5568" }}>
          Proyectos propios con código disponible públicamente.
        </p>

        <div className="grid md:grid-cols-2 gap-6 items-start">
          {projects.map((project, idx) => {
            if (project.status === "placeholder") {
              return (
                <div
                  key={idx}
                  className="rounded-lg border-2 border-dashed border-[#A8C4E0]/40 bg-white/50 p-6 flex flex-col items-center justify-center min-h-[200px] text-center"
                >
                  <div
                    className="w-10 h-10 rounded-lg mb-4 flex items-center justify-center"
                    style={{ backgroundColor: "#EDF0F4" }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A8C4E0" strokeWidth="1.5">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path d="M3 9h18M9 21V9" />
                    </svg>
                  </div>
                  <p className="text-sm font-medium mb-1" style={{ color: "#0D2B55" }}>
                    Próximamente
                  </p>
                  <p className="text-xs" style={{ color: "#A8C4E0" }}>En construcción</p>
                </div>
              );
            }

            return (
              <div
                key={idx}
                className="bg-white rounded-lg border border-[#EDF0F4] hover:border-[#A8C4E0] transition-colors p-6 flex flex-col"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "#EDF0F4" }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0D2B55" strokeWidth="1.5">
                      <rect x="2" y="3" width="20" height="14" rx="2" />
                      <path d="M8 21h8M12 17v4" />
                    </svg>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide"
                      style={{ backgroundColor: "#EDF0F4", color: "#4A5568" }}
                    >
                      MIT
                    </span>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-opacity hover:opacity-70"
                        style={{ color: "#4A5568" }}
                        aria-label="Ver en GitHub"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-sm font-bold mb-2" style={{ color: "#0D2B55" }}>
                  {project.name}
                </h3>

                <p className="text-xs leading-relaxed mb-4" style={{ color: "#4A5568" }}>
                  {project.description}
                </p>

                <ul className="space-y-1.5 mb-4 flex-1">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="flex gap-2 text-xs leading-relaxed" style={{ color: "#4A5568" }}>
                      <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: "#D95F20" }} />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-[10px] bg-[#EDF0F4] text-[#4A5568]">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium transition-opacity hover:opacity-70"
                    style={{ color: "#0D2B55" }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    Ver en GitHub →
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
