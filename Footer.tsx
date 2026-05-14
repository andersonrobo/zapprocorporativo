import { MapPin, Phone, Mail, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0E2038] pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <img
              src="/manus-storage/zappro-logo-white-transparent_3b50a0cc.png"
              alt="Zappro - Inteligência em Gestão de Ambientes"
              className="h-10 w-auto mb-5"
            />
            <p className="text-white/60 leading-relaxed max-w-md mb-6">
              Inteligência em gestão de ambientes. Limpeza corporativa premium com equipe 
              treinada, supervisão ativa e substituição garantida em até 2 horas.
            </p>
            <a
              href="https://instagram.com/zap.pro_sc"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/60 hover:text-[#F07F3C] transition-colors"
            >
              <Instagram className="w-5 h-5" />
              <span className="text-sm font-medium">@zap.pro_sc</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-5">Navegação</h4>
            <ul className="space-y-3">
              <li>
                <a href="#diferenciais" className="text-white/60 hover:text-[#F07F3C] transition-colors text-sm">
                  Diferenciais
                </a>
              </li>
              <li>
                <a href="#beneficios" className="text-white/60 hover:text-[#F07F3C] transition-colors text-sm">
                  Benefícios
                </a>
              </li>
              <li>
                <a href="#processo" className="text-white/60 hover:text-[#F07F3C] transition-colors text-sm">
                  Como Funciona
                </a>
              </li>
              <li>
                <a href="#sobre" className="text-white/60 hover:text-[#F07F3C] transition-colors text-sm">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#faq" className="text-white/60 hover:text-[#F07F3C] transition-colors text-sm">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#formulario" className="text-white/60 hover:text-[#F07F3C] transition-colors text-sm">
                  Solicitar Diagnóstico
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-5">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F07F3C] flex-shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm">Itajaí, SC — Brasil<br/>Atendemos BC, Itajaí e Navegantes</span>
              </li>
              <li>
                <a href="https://wa.me/5547992785824" className="flex items-center gap-3 text-white/60 hover:text-[#F07F3C] transition-colors">
                  <Phone className="w-5 h-5 text-[#F07F3C] flex-shrink-0" />
                  <span className="text-sm">(47) 99278-5824</span>
                </a>
              </li>
              <li>
                <a href="mailto:contato@zappro.com.br" className="flex items-center gap-3 text-white/60 hover:text-[#F07F3C] transition-colors">
                  <Mail className="w-5 h-5 text-[#F07F3C] flex-shrink-0" />
                  <span className="text-sm">contato@zappro.com.br</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © 2026 Zap.Pro — Todos os direitos reservados.
          </p>
          <p className="text-white/40 text-sm">
            Inteligência em Gestão de Ambientes
          </p>
        </div>
      </div>
    </footer>
  );
}
