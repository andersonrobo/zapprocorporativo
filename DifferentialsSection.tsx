import { Clock, GraduationCap, ClipboardCheck, Package, Shield, Users } from "lucide-react";

const differentials = [
  {
    icon: Clock,
    title: "Substituição em até 2 Horas",
    description: "Se um colaborador não comparecer, temos um substituto treinado pronto em até 2 horas. Sua operação nunca para.",
  },
  {
    icon: GraduationCap,
    title: "Equipe Treinada e Padronizada",
    description: "Treinamento rigoroso em comunicação, postura, técnicas de limpeza e uso correto de produtos para cada superfície.",
  },
  {
    icon: ClipboardCheck,
    title: "Supervisão Ativa Diária",
    description: "Checklist completo todos os dias. Relatórios mensais com indicadores de qualidade para você acompanhar.",
  },
  {
    icon: Package,
    title: "Gestão Completa de Insumos",
    description: "Fornecemos todos os produtos e equipamentos profissionais. Você não precisa comprar, armazenar ou gerenciar nada.",
  },
  {
    icon: Shield,
    title: "Conformidade e Blindagem Jurídica",
    description: "Conformidade trabalhista total, certificação NR32 para ambientes de saúde e proteção legal completa para sua empresa.",
  },
  {
    icon: Users,
    title: "Baixa Rotatividade",
    description: "Equipe estável que conhece seu ambiente em profundidade. Sem fidelidade contratual e sem multa de rescisão.",
  },
];

export function DifferentialsSection() {
  return (
    <section id="diferenciais" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block text-[#F07F3C] font-semibold text-sm uppercase tracking-widest mb-4">
            Por que a Zappro
          </span>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#0E2038] leading-tight mb-6">
            Diferenciais que fazem a diferença no seu dia a dia
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Cada detalhe da nossa operação foi pensado para eliminar suas preocupações 
            e garantir um ambiente corporativo impecável, todos os dias.
          </p>
        </div>

        {/* Differentials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {differentials.map((diff, index) => (
            <div
              key={index}
              className="group relative bg-white border border-gray-100 rounded-xl p-8 hover:shadow-xl hover:shadow-gray-100/80 hover:border-[#F07F3C]/20 transition-all duration-300"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-[#F07F3C]/0 to-transparent group-hover:via-[#F07F3C] transition-all duration-500" />
              
              <div className="w-14 h-14 rounded-xl bg-[#0E2038]/5 flex items-center justify-center mb-6 group-hover:bg-[#F07F3C]/10 transition-colors duration-300">
                <diff.icon className="w-7 h-7 text-[#0E2038] group-hover:text-[#F07F3C] transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-[#0E2038] mb-3">
                {diff.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {diff.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
