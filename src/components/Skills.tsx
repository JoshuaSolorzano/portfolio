import { Badge } from "@/components/ui/badge";

const skillGroups = [
  {
    category: "Arquitectura & Desarrollo",
    skills: [
      "Microservicios",
      "Arquitectura Monolítica",
      "Full-Stack JS/TypeScript",
      "Next.js",
      "Node.js",
      "REST APIs",
      "PHP / Laravel",
    ],
  },
  {
    category: "IA & Automatización",
    skills: [
      "Python",
      "PyAutoGUI",
      "RPA",
      "LLMs",
      "Automatización de procesos",
      "Integración con sistemas legacy",
    ],
  },
  {
    category: "Datos",
    skills: ["SQL", "ETL", "INFORMIX", "ERP", "Análisis predictivo"],
  },
  {
    category: "Infraestructura",
    skills: [
      "Servidores físicos/virtuales",
      "AWS",
      "Ubuntu, Windows Server",
    ],
  },
  {
    category: "Gestión & Metodologías",
    skills: [
      "Scrum",
      "Kanban",
      "GIT",
      "Análisis ROI / Presupuesto",
      "Factibilidad económica",
      "Documentación técnica",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <p className="text-xs tracking-[0.3em] uppercase font-semibold mb-3" style={{ color: "#D95F20" }}>
          Competencias
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12" style={{ color: "#0D2B55" }}>
          Habilidades técnicas
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillGroups.map((group) => (
            <div key={group.category} className="space-y-3">
              <h3 className="text-xs font-bold tracking-widest uppercase" style={{ color: "#0D2B55" }}>
                {group.category}
              </h3>
              <div
                className="w-6 h-0.5 rounded"
                style={{ backgroundColor: "#D95F20" }}
              />
              <div className="flex flex-wrap gap-2 pt-1">
                {group.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="text-xs font-normal bg-[#EDF0F4] text-[#4A5568] hover:bg-[#A8C4E0]/30 transition-colors"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
