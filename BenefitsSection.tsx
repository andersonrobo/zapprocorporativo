import { Building2, TrendingUp, Wrench, Heart } from "lucide-react";

const benefits = [
  {
    icon: Building2,
    title: "Imagem Corporativa Elevada",
    description: "Um ambiente impecável transmite profissionalismo e qualidade. Seus clientes e parceiros percebem a diferença desde o primeiro momento.",
  },
  {
    icon: TrendingUp,
    title: "Produtividade Aumentada",
    description: "Um espaço limpo, organizado e bem cuidado aumenta a satisfação e a produtividade dos seus colaboradores.",
  },
  {
    icon: Wrench,
    title: "Zero Problemas Operacionais",
    description: "Sem atrasos, sem faltas, sem surpresas. Sua operação funciona como um relógio, todos os dias.",
  },
  {
    icon: Heart,
    title: "Paz de Espírito",
    description: "Você dorme tranquilo sabendo que seu ambiente está nas mãos de profissionais confiáveis e preparados.",
  },
];

export function BenefitsSection() {
  return (
    <section id="beneficios" className="py-20 lg:py-28 bg-[#F8F9FA]">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Content */}
          <div>
            <span className="inline-block text-[#F07F3C] font-semibold text-sm uppercase tracking-widest mb-4">
              Resultados Reais
            </span>
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#0E2038] leading-tight mb-6">
              Resultados que impactam seu negócio
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-10">
              Mais do que limpeza, entregamos uma transformação completa na percepção 
              de valor do seu ambiente corporativo.
            </p>

            {/* Benefits List */}
            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-white border border-gray-200 flex items-center justify-center shadow-sm">
                    <benefit.icon className="w-6 h-6 text-[#F07F3C]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#0E2038] mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/manus-storage/zappro-real-equip_956b4d00.jpg"
                alt="Gestor Zappro realizando limpeza em ambiente premium"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Stats overlay */}
            <div className="absolute -bottom-6 left-6 right-6 bg-white rounded-xl p-6 shadow-xl border border-gray-100">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl lg:text-3xl font-bold text-[#0E2038]">98%</p>
                  <p className="text-xs text-gray-500 mt-1">Satisfação</p>
                </div>
                <div className="border-l border-r border-gray-200">
                  <p className="text-2xl lg:text-3xl font-bold text-[#0E2038]">2h</p>
                  <p className="text-xs text-gray-500 mt-1">Substituição</p>
                </div>
                <div>
                  <p className="text-2xl lg:text-3xl font-bold text-[#0E2038]">0</p>
                  <p className="text-xs text-gray-500 mt-1">Multa rescisão</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
