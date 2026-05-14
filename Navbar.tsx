import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Diferenciais", href: "#diferenciais" },
    { label: "Benefícios", href: "#beneficios" },
    { label: "Como Funciona", href: "#processo" },
    { label: "Sobre Nós", href: "#sobre" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <nav className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center">
            <img
              src={isScrolled ? "/manus-storage/zappro-logo-transparent_225c748b.png" : "/manus-storage/zappro-logo-white-transparent_3b50a0cc.png"}
              alt="Zappro - Inteligência em Gestão de Ambientes"
              className="h-8 lg:h-10 w-auto transition-all duration-300"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 hover:text-[#F07F3C] ${
                  isScrolled ? "text-[#0E2038]" : "text-white/90"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://wa.me/5547992785824?text=Olá!%20Gostaria%20de%20solicitar%20um%20diagnóstico%20operacional%20da%20Zap%20Pro."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#F07F3C] hover:bg-[#d96a2d] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 shadow-lg shadow-[#F07F3C]/20 hover:shadow-[#F07F3C]/30 active:scale-[0.97]"
            >
              <Phone className="w-4 h-4" />
              Solicitar Diagnóstico
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? "text-[#0E2038]" : "text-white"
            }`}
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-100 animate-in slide-in-from-top-2 duration-200">
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-[#0E2038] font-medium py-2 hover:text-[#F07F3C] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://wa.me/5547992785824?text=Olá!%20Gostaria%20de%20solicitar%20um%20diagnóstico%20operacional%20da%20Zap%20Pro."
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-[#F07F3C] hover:bg-[#d96a2d] text-white px-5 py-3 rounded-lg font-semibold transition-all duration-200 mt-4"
              >
                Solicitar Diagnóstico Gratuito
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
