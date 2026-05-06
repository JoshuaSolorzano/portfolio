import { Separator } from "@/components/ui/separator";

export default function About() {
  return (
    <section id="about" className="py-24 px-6" style={{ backgroundColor: "#EDF0F4" }}>
      <div className="max-w-5xl mx-auto">
        <p className="text-xs tracking-[0.3em] uppercase font-semibold mb-3" style={{ color: "#D95F20" }}>
          Sobre mí
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-10" style={{ color: "#0D2B55" }}>
          Construyo software que importa.
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-5 text-[#4A5568] leading-relaxed">
            <p>
              Soy Ingeniero de Sistemas especializado en{" "}
              <strong className="text-[#0D2B55]">Desarrollo y Arquitectura de Software</strong>.
              Me apasiona transformar necesidades operativas complejas en sistemas
              que reducen tiempos, eliminan errores y generan valor real para el negocio.
            </p>
            <p>              
              Lidero proyectos de innovación con análisis técnico-económico (ROI, presupuesto)
              y los presento ante comités directivos. Trabajo en entornos de alta
              criticidad con sistemas que operan 24/7.
            </p>
            <p>
              En los últimos meses, ante la alta demanda de funcionalidades y la necesidad
              de escalar sin depender de integraciones directas, incursionamos fuertemente
              en la{" "}
              <strong className="text-[#D95F20]">automatización de procesos con IA</strong>:
              desde RPA con PyAutoGUI para sistemas legacy hasta integración de LLMs
              para análisis de datos no estructurados.
            </p>
          </div>

          <div className="space-y-6">
            <Separator style={{ backgroundColor: "#D95F20", height: "2px", width: "40px" }} />
            <div className="grid grid-cols-2 gap-6">
              {[
                { number: "5+", label: "Años de experiencia" },
                { number: "6+", label: "Proyectos críticos" },
                { number: "3+", label: "Proyectos Personales" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-bold" style={{ color: "#D95F20" }}>
                    {stat.number}
                  </p>
                  <p className="text-sm mt-1" style={{ color: "#4A5568" }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
