import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Qual é o diferencial da Zappro em relação a outras empresas de limpeza?",
    answer: "Somos especialistas em limpeza corporativa premium. Enquanto outros oferecem serviços genéricos, nós focamos em excelência absoluta com substituição em até 2h, supervisão ativa diária com checklist, equipe treinada em padrão hoteleiro e gestão completa de insumos. Além disso, não temos fidelidade contratual nem multa de rescisão.",
  },
  {
    question: "Como funciona a substituição em até 2 horas?",
    answer: "Mantemos uma equipe de substitutos 100% treinados em prontidão. No início de cada contrato, tanto o profissional titular quanto o substituto são treinados simultaneamente no seu ambiente. Se o titular não comparecer (identificamos até 45 minutos antes do horário), mobilizamos o substituto imediatamente, garantindo que sua operação nunca pare.",
  },
  {
    question: "Vocês fornecem os produtos e equipamentos de limpeza?",
    answer: "Sim. Fazemos a gestão completa de insumos — fornecemos todos os produtos específicos para cada tipo de superfície e equipamentos profissionais. Você não precisa comprar, armazenar ou gerenciar nada. Isso é visto como um grande diferencial pelos nossos clientes empresários.",
  },
  {
    question: "Posso contratar sob demanda ou apenas planos mensais?",
    answer: "Oferecemos ambas as opções com total flexibilidade. Você pode contratar serviços pontuais (sob demanda) ou planos mensais com frequência customizável — 1x por semana, 2x, 3x ou diariamente. A contratação sob demanda é muito procurada por empresas que precisam de flexibilidade.",
  },
  {
    question: "Vocês atendem clínicas e ambientes com requisitos especiais?",
    answer: "Sim. Somos certificados NR32 e atendemos clínicas de estética, oncologia, fisioterapia, odontologia e outros segmentos que exigem conformidade especial. Fazemos gestão de resíduos contaminantes e utilizamos protocolos específicos para ambientes de saúde.",
  },
  {
    question: "Existe fidelidade contratual ou multa de rescisão?",
    answer: "Não. Nosso contrato não tem fidelidade nem multa de rescisão. Acreditamos que a qualidade do nosso serviço é o que mantém nossos clientes conosco — não cláusulas contratuais. Você fica porque quer, não porque precisa.",
  },
  {
    question: "Qual a região de atendimento?",
    answer: "Atendemos empresas em Balneário Camboriú, Itajaí e Navegantes (Gravatá e Centro). Para projetos especiais, podemos avaliar outras localidades na região.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 lg:py-28 bg-[#F8F9FA]">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-14">
            <span className="inline-block text-[#F07F3C] font-semibold text-sm uppercase tracking-widest mb-4">
              Perguntas Frequentes
            </span>
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#0E2038] leading-tight mb-6">
              Tire suas dúvidas
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Respondemos as perguntas mais comuns sobre nossos serviços de limpeza corporativa.
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl border transition-all duration-300 ${
                  openIndex === index
                    ? "border-[#F07F3C]/30 shadow-md"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="text-[#0E2038] font-semibold pr-4 leading-snug">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#F07F3C] flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="px-6 pb-6 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
