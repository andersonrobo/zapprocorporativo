import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ricardo Mendes",
    role: "Diretor Administrativo",
    company: "Clínica Premium Estética",
    text: "Desde que contratamos a Zappro, a percepção dos nossos pacientes sobre o ambiente melhorou significativamente. A equipe é discreta, profissional e extremamente confiável. Não temos mais preocupação com limpeza.",
    rating: 5,
  },
  {
    name: "Fernanda Costa",
    role: "Gestora de Facilities",
    company: "Escritório Corporativo",
    text: "A substituição em até 2 horas foi o que nos convenceu. Em 8 meses de contrato, nunca ficamos sem profissional. A supervisão diária com checklist nos dá total controle da qualidade.",
    rating: 5,
  },
  {
    name: "Marcos Oliveira",
    role: "Sócio-Diretor",
    company: "Concessionária de Alto Padrão",
    text: "O fato de não precisarmos nos preocupar com produtos e equipamentos é um diferencial enorme. A Zappro cuida de tudo. Nossa loja está sempre impecável para receber os clientes.",
    rating: 5,
  },
];

const segments = [
  "Escritórios Corporativos",
  "Clínicas e Consultórios",
  "Concessionárias",
  "Lojas de Shopping",
  "Prédios Comerciais",
  "Galpões Logísticos",
];

export function SocialProofSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block text-[#F07F3C] font-semibold text-sm uppercase tracking-widest mb-4">
            Confiança Comprovada
          </span>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#0E2038] leading-tight mb-6">
            O que nossos clientes dizem
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Empresas de diversos segmentos confiam na Zappro para manter seus ambientes 
            impecáveis e profissionais.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative bg-white border border-gray-100 rounded-xl p-8 hover:shadow-lg hover:border-gray-200 transition-all duration-300"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-[#F07F3C]/20 mb-4" />
              
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#F07F3C] text-[#F07F3C]" />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-700 leading-relaxed mb-6 text-[15px]">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="border-t border-gray-100 pt-4">
                <p className="font-bold text-[#0E2038]">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
                <p className="text-sm text-[#F07F3C] font-medium">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Real Team Photo + Segments */}
        <div className="grid lg:grid-cols-5 gap-8 items-center">
          {/* Team Photo */}
          <div className="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-xl">
            <img
              src="/manus-storage/zappro-real-team_4d9be15f.jpg"
              alt="Equipe Zappro uniformizada — profissionais treinados e padronizados"
              className="w-full h-auto object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0E2038]/80 to-transparent p-6">
              <p className="text-white font-bold text-lg">Equipe Zappro</p>
              <p className="text-white/80 text-sm">Profissionais treinados em padrão hoteleiro</p>
            </div>
          </div>

          {/* Segments */}
          <div className="lg:col-span-3">
            <div className="bg-[#F8F9FA] rounded-2xl p-8 lg:p-10 h-full">
              <h3 className="text-lg font-bold text-[#0E2038] mb-6">
                Segmentos que atendemos com excelência
              </h3>
              <div className="flex flex-wrap gap-3 lg:gap-4">
                {segments.map((segment, index) => (
                  <span
                    key={index}
                    className="bg-white border border-gray-200 rounded-full px-5 py-2.5 text-sm font-medium text-[#0E2038] shadow-sm"
                  >
                    {segment}
                  </span>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-[#0E2038]">98%</p>
                    <p className="text-xs text-gray-500 mt-1">Taxa de Satisfação</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#0E2038]">+50</p>
                    <p className="text-xs text-gray-500 mt-1">Empresas Atendidas</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#F07F3C]">0</p>
                    <p className="text-xs text-gray-500 mt-1">Multa de Rescisão</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
