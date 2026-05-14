import { MessageSquare, FileSearch, PlayCircle, BarChart3, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Solicite um Diagnóstico",
    description: "Entre em contato e agende um diagnóstico gratuito do seu ambiente corporativo. Sem compromisso.",
  },
  {
    number: "02",
    icon: FileSearch,
    title: "Solução Personalizada",
    description: "Analisamos suas necessidades específicas e apresentamos uma proposta customizada para sua operação.",
  },
  {
    number: "03",
    icon: PlayCircle,
    title: "Implementação Supervisionada",
    description: "Iniciamos o serviço com equipe titular e substituta treinadas simultaneamente no seu ambiente.",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "Acompanhamento Contínuo",
    description: "Supervisão ativa diária, relatórios mensais e indicadores de qualidade para total transparência.",
  },
];

export function ProcessSection() {
  return (
    <section id="processo" className="py-20 lg:py-28 bg-[#0E2038] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F07F3C]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F07F3C]/3 rounded-full blur-3xl" />

      <div className="relative z-10 container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block text-[#F07F3C] font-semibold text-sm uppercase tracking-widest mb-4">
            Como Funciona
          </span>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white leading-tight mb-6">
            Começar é simples e sem burocracia
          </h2>
          <p className="text-lg text-white/70 leading-relaxed">
            Em poucos passos, seu ambiente corporativo será transformado com 
            profissionalismo e excelência.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 h-full hover:bg-white/10 hover:border-[#F07F3C]/30 transition-all duration-300">
                {/* Number */}
                <span className="text-5xl font-bold text-[#F07F3C]/20 group-hover:text-[#F07F3C]/40 transition-colors">
                  {step.number}
                </span>
                
                {/* Icon */}
                <div className="w-12 h-12 rounded-lg bg-[#F07F3C]/10 flex items-center justify-center my-5">
                  <step.icon className="w-6 h-6 text-[#F07F3C]" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-white/60 leading-relaxed text-[15px]">
                  {step.description}
                </p>
              </div>

              {/* Arrow connector (hidden on last item and mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:flex absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-5 h-5 text-[#F07F3C]/40" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <a
            href="#formulario"
            className="inline-flex items-center gap-2 bg-[#F07F3C] hover:bg-[#d96a2d] text-white px-8 py-4 rounded-lg font-bold transition-all duration-200 shadow-lg shadow-[#F07F3C]/25 active:scale-[0.97] group"
          >
            Iniciar Diagnóstico Gratuito
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
