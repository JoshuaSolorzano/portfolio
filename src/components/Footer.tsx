export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-[#EDF0F4]">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <a
          href="https://portfolio-tau-eight-ierri5tp2.vercel.app"
          className="text-xs hover:text-[#D95F20] transition-colors"
          style={{ color: "#A8C4E0" }}
        >
          © 2026 Joshua Solórzano. La Paz, Bolivia.
        </a>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/JoshuaSolorzano"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs transition-colors hover:text-[#D95F20]"
            style={{ color: "#4A5568" }}
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/joshua-eliazar-solorzano-duarte-0b561823a/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs transition-colors hover:text-[#D95F20]"
            style={{ color: "#4A5568" }}
          >
            LinkedIn
          </a>
          <a
            href="mailto:joshuaeliazarsolorzanoduarte@gmail.com"
            className="text-xs transition-colors hover:text-[#D95F20]"
            style={{ color: "#4A5568" }}
          >
            Email
          </a>
          <a
            href="tel:+59172509387"
            className="text-xs transition-colors hover:text-[#D95F20]"
            style={{ color: "#4A5568" }}
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
