import { AlertTriangle, XCircle, TrendingDown, Users } from "lucide-react";

const problems = [
  {
    icon: XCircle,
    title: "Falta de Padronização",
    description: "Cada dia a limpeza é feita de um jeito diferente. Sem processos, sem checklist, sem controle de qualidade.",
  },
  {
    icon: Users,
    title: "Equipes Despreparadas",
    description: "Profissionais sem treinamento adequado, sem postura corporativa e que não entendem as necessidades do seu ambiente.",
  },
  {
    icon: AlertTriangle,
    title: "Faltas e Atrasos",
    description: "Funcionários que não comparecem, sem aviso e sem substituto. Sua operação fica comprometida.",
  },
  {
    icon: TrendingDown,
    title: "Impacto na Imagem",
    description: "Um ambiente mal cuidado prejudica a percepção de clientes, parceiros e colaboradores sobre sua empresa.",
  },
];

export function ProblemSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block text-[#F07F3C] font-semibold text-sm uppercase tracking-widest mb-4">
            O Desafio
          </span>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#0E2038] leading-tight mb-6">
            Seu ambiente corporativo está transmitindo a imagem certa?
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            A primeira impressão que seus clientes e parceiros têm da sua empresa acontece 
            no momento em que entram pela porta. Quando a limpeza não atende ao padrão, 
            os problemas se acumulam silenciosamente.
          </p>
        </div>

        {/* Problem Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="group relative bg-gray-50 border border-gray-100 rounded-xl p-8 hover:bg-white hover:shadow-xl hover:shadow-gray-100/80 hover:border-gray-200 transition-all duration-300"
            >
              <div className="flex items-start gap-5">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-red-50 flex items-center justify-center group-hover:bg-red-100 transition-colors">
                  <problem.icon className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#0E2038] mb-2">
                    {problem.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {problem.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Statement */}
        <div className="max-w-3xl mx-auto text-center mt-14">
          <p className="text-lg text-[#0E2038] font-medium leading-relaxed">
            Esses problemas custam mais do que você imagina: afetam a produtividade, 
            prejudicam sua reputação e geram <strong>dor de cabeça constante</strong>.
          </p>
        </div>
      </div>
    </section>
  );
}
