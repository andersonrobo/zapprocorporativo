import { ArrowRight, Shield, Clock, CheckCircle } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-[100vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663653566553/admB7rBuayy8nQSfhbU58M/hero-corporate-office-aBa4DjppPUt3dzVxpxD9MK.webp"
          alt="Ambiente corporativo premium"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E2038]/92 via-[#0E2038]/75 to-[#0E2038]/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 pt-24 pb-16 lg:pt-32 lg:pb-24">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#F07F3C] animate-pulse" />
            <span className="text-white/90 text-sm font-medium tracking-wide">
              Limpeza Corporativa Premium
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.08] mb-6 tracking-tight">
            Ambientes que{" "}
            <span className="text-[#F07F3C]">transmitem</span>{" "}
            a excelência do seu negócio
          </h1>

          {/* Subheadline */}
          <p className="text-lg lg:text-xl text-white/80 leading-relaxed mb-10 max-w-2xl">
            Gestão profissional de limpeza corporativa com equipe treinada em padrão hoteleiro, 
            supervisão ativa diária e substituição garantida em até 2 horas. 
            Sua empresa merece um ambiente impecável.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-14">
            <a
              href="#formulario"
              className="inline-flex items-center justify-center gap-2 bg-[#F07F3C] hover:bg-[#d96a2d] text-white px-8 py-4 rounded-lg text-base font-bold transition-all duration-200 shadow-xl shadow-[#F07F3C]/25 hover:shadow-[#F07F3C]/40 active:scale-[0.97] group"
            >
              Solicitar Diagnóstico Gratuito
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="https://wa.me/5547992785824?text=Olá!%20Gostaria%20de%20solicitar%20um%20diagnóstico%20operacional%20da%20Zap%20Pro."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-lg text-base font-semibold transition-all duration-200"
            >
              Falar com Especialista
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap gap-6 lg:gap-10">
            <div className="flex items-center gap-2.5">
              <Clock className="w-5 h-5 text-[#F07F3C]" />
              <span className="text-white/80 text-sm font-medium">Substituição em até 2h</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Shield className="w-5 h-5 text-[#F07F3C]" />
              <span className="text-white/80 text-sm font-medium">Sem multa de rescisão</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle className="w-5 h-5 text-[#F07F3C]" />
              <span className="text-white/80 text-sm font-medium">Supervisão ativa diária</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
