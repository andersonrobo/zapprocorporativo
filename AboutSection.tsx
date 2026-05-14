import { Award, MapPin, Handshake } from "lucide-react";

export function AboutSection() {
  return (
    <section id="sobre" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Content */}
          <div>
            <span className="inline-block text-[#F07F3C] font-semibold text-sm uppercase tracking-widest mb-4">
              Sobre a Zappro
            </span>
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#0E2038] leading-tight mb-6">
              Inteligência em Gestão de Ambientes
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              A Zappro é uma empresa especializada em limpeza corporativa de alto padrão, 
              vinculada à ACII (Associação Comercial e Industrial de Itajaí). Somos comprometidos 
              com a excelência, a profissionalização do setor e o combate ao amadorismo.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-10">
              Nossa missão é trazer <strong>paz de espírito</strong> para empresas que já estão 
              cansadas de ter dor de cabeça com limpeza. Acreditamos que a qualidade do seu 
              ambiente reflete a qualidade do seu negócio.
            </p>

            {/* Values */}
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="text-center sm:text-left">
                <div className="w-12 h-12 rounded-lg bg-[#0E2038]/5 flex items-center justify-center mb-3 mx-auto sm:mx-0">
                  <Award className="w-6 h-6 text-[#0E2038]" />
                </div>
                <h4 className="font-bold text-[#0E2038] mb-1">Excelência</h4>
                <p className="text-sm text-gray-500">Padrão hoteleiro em cada detalhe</p>
              </div>
              <div className="text-center sm:text-left">
                <div className="w-12 h-12 rounded-lg bg-[#0E2038]/5 flex items-center justify-center mb-3 mx-auto sm:mx-0">
                  <Handshake className="w-6 h-6 text-[#0E2038]" />
                </div>
                <h4 className="font-bold text-[#0E2038] mb-1">Confiabilidade</h4>
                <p className="text-sm text-gray-500">Você pode contar conosco</p>
              </div>
              <div className="text-center sm:text-left">
                <div className="w-12 h-12 rounded-lg bg-[#0E2038]/5 flex items-center justify-center mb-3 mx-auto sm:mx-0">
                  <MapPin className="w-6 h-6 text-[#0E2038]" />
                </div>
                <h4 className="font-bold text-[#0E2038] mb-1">Presença Local</h4>
                <p className="text-sm text-gray-500">Itajaí, BC e região</p>
              </div>
            </div>
          </div>

          {/* Right: Image + Trust badges */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/manus-storage/zappro-real-trio_2608a9f3.jpg"
                alt="Equipe Zappro com gestora — liderança e profissionalismo"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Trust badges */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5">
                <Award className="w-5 h-5 text-[#F07F3C]" />
                <span className="text-sm font-medium text-[#0E2038]">Vinculada à ACII</span>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5">
                <Award className="w-5 h-5 text-[#F07F3C]" />
                <span className="text-sm font-medium text-[#0E2038]">Certificação NR32</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
