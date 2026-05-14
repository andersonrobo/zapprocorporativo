import { ArrowRight, Check } from "lucide-react";

const solutionPoints = [
  "Limpeza técnica de alto padrão com continuidade absoluta",
  "Equipe treinada em protocolos corporativos e discrição",
  "Supervisão ativa diária com checklist completo",
  "Gestão completa de insumos — você não compra nada",
  "Conformidade trabalhista total e blindagem jurídica",
  "Substituição garantida em até 2 horas",
];

export function SolutionSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#0E2038] relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "40px 40px" }} />
      </div>

      <div className="relative z-10 container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/manus-storage/zappro-real-cleaning_6c32fb5a.jpg"
                alt="Equipe profissional Zappro"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 lg:bottom-8 lg:-right-6 bg-[#F07F3C] text-white rounded-xl px-5 py-3 shadow-xl">
              <p className="text-2xl font-bold">2h</p>
              <p className="text-xs font-medium opacity-90">Substituição<br/>garantida</p>
            </div>
          </div>

          {/* Right: Content */}
          <div className="order-1 lg:order-2">
            <span className="inline-block text-[#F07F3C] font-semibold text-sm uppercase tracking-widest mb-4">
              A Solução
            </span>
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white leading-tight mb-6">
              Gestão profissional que traz{" "}
              <span className="text-[#F07F3C]">paz de espírito</span>
            </h2>
            <p className="text-lg text-white/70 leading-relaxed mb-8">
              A Zappro não é apenas um serviço de limpeza — é um parceiro estratégico 
              que garante que seu ambiente sempre transmita profissionalismo, 
              confiabilidade e qualidade. Operação invisível, resultados visíveis.
            </p>

            {/* Solution Points */}
            <div className="space-y-4 mb-10">
              {solutionPoints.map((point, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#F07F3C]/20 flex items-center justify-center mt-0.5">
                    <Check className="w-3.5 h-3.5 text-[#F07F3C]" />
                  </div>
                  <span className="text-white/85 font-medium">{point}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#formulario"
              className="inline-flex items-center gap-2 bg-[#F07F3C] hover:bg-[#d96a2d] text-white px-7 py-3.5 rounded-lg font-bold transition-all duration-200 shadow-lg shadow-[#F07F3C]/25 active:scale-[0.97] group"
            >
              Quero Conhecer a Solução
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
