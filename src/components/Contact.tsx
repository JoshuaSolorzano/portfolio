export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6"
      style={{ backgroundColor: "#0D2B55" }}
    >
      <div className="max-w-5xl mx-auto text-center">
        <p
          className="text-xs tracking-[0.3em] uppercase font-semibold mb-3"
          style={{ color: "#D95F20" }}
        >
          Contacto
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-5">
          Hablemos.
        </h2>
        <p className="text-sm leading-relaxed mb-6 max-w-md mx-auto" style={{ color: "#A8C4E0" }}>
          Abierto a cualquier tipo de oportunidad: freelance, consultoría
          técnica, trabajo remoto o posición de tiempo completo. Si tienes
          un proyecto o una vacante, me interesa escucharte.
        </p>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {["Freelance", "Consultoría", "Tiempo completo", "Remoto"].map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full border"
              style={{ borderColor: "rgba(168,196,224,0.3)", color: "#A8C4E0" }}
            >
              {tag}
            </span>
          ))}
        </div>

        <a
          href="mailto:joshuaeliazarsolorzanoduarte@gmail.com"
          className="inline-flex items-center gap-2 px-8 py-4 rounded text-sm font-semibold text-white transition-opacity hover:opacity-90 mb-12"
          style={{ backgroundColor: "#D95F20" }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
          Escribirme un correo
        </a>

        <div className="flex flex-wrap justify-center gap-8 text-sm" style={{ color: "#A8C4E0" }}>
          <a
            href="mailto:joshuaeliazarsolorzanoduarte@gmail.com"
            className="hover:text-white transition-colors"
          >
            joshuaeliazarsolorzanoduarte@gmail.com
          </a>
          <span className="opacity-30">·</span>
          <span>+591 72509387</span>
          <span className="opacity-30">·</span>
          <span>La Paz, Bolivia</span>
          <span className="opacity-30">·</span>
          <a
            href="https://www.linkedin.com/in/joshua-eliazar-solorzano-duarte-0b561823a/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
