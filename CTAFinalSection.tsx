import { useState } from "react";
import { ArrowRight, CheckCircle, Phone } from "lucide-react";

export function CTAFinalSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    companyType: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build WhatsApp message with form data
    const whatsappMessage = `Olá! Gostaria de solicitar um diagnóstico operacional da Zap Pro.%0A%0ANome: ${formData.name}%0AEmpresa: ${formData.company}%0ATipo: ${formData.companyType}%0ATelefone: ${formData.phone}%0AEmail: ${formData.email}%0AMensagem: ${formData.message}`;
    window.open(`https://wa.me/5547992785824?text=${whatsappMessage}`, "_blank");
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="formulario" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 opacity-[0.03]">
        <img
          src="/manus-storage/zappro-real-team_4d9be15f.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: CTA Content */}
          <div className="lg:sticky lg:top-32">
            <span className="inline-block text-[#F07F3C] font-semibold text-sm uppercase tracking-widest mb-4">
              Diagnóstico Gratuito
            </span>
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-[#0E2038] leading-tight mb-6">
              Transforme seu ambiente corporativo hoje
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Solicite um diagnóstico gratuito e descubra como elevar a imagem da sua empresa 
              com limpeza corporativa premium. Sem compromisso, sem burocracia.
            </p>

            {/* Benefits list */}
            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-[#F07F3C]" />
                <span className="text-[#0E2038] font-medium">Diagnóstico 100% gratuito e sem compromisso</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-[#F07F3C]" />
                <span className="text-[#0E2038] font-medium">Proposta personalizada em até 48h</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-[#F07F3C]" />
                <span className="text-[#0E2038] font-medium">Sem fidelidade e sem multa de rescisão</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-[#F07F3C]" />
                <span className="text-[#0E2038] font-medium">Início do serviço em até 7 dias</span>
              </div>
            </div>

            {/* Alternative CTA */}
            <div className="bg-[#0E2038] rounded-xl p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#F07F3C]/20 flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-[#F07F3C]" />
              </div>
              <div>
                <p className="text-white/70 text-sm">Prefere falar diretamente?</p>
                <a
                  href="https://wa.me/5547992785824?text=Olá!%20Gostaria%20de%20solicitar%20um%20diagnóstico%20operacional%20da%20Zap%20Pro."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-bold hover:text-[#F07F3C] transition-colors"
                >
                  Fale com um especialista no WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xl p-8 lg:p-10">
            {!isSubmitted ? (
              <>
                <h3 className="text-2xl font-bold text-[#0E2038] mb-2">
                  Solicite seu Diagnóstico
                </h3>
                <p className="text-gray-500 mb-8">
                  Preencha os dados abaixo e receba uma análise personalizada.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-[#0E2038] mb-1.5">
                      Nome completo *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#F07F3C] focus:ring-2 focus:ring-[#F07F3C]/20 outline-none transition-all text-[#0E2038]"
                      placeholder="Seu nome"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-[#0E2038] mb-1.5">
                        E-mail *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#F07F3C] focus:ring-2 focus:ring-[#F07F3C]/20 outline-none transition-all text-[#0E2038]"
                        placeholder="seu@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#0E2038] mb-1.5">
                        Telefone *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#F07F3C] focus:ring-2 focus:ring-[#F07F3C]/20 outline-none transition-all text-[#0E2038]"
                        placeholder="(47) 99999-9999"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-[#0E2038] mb-1.5">
                        Empresa *
                      </label>
                      <input
                        type="text"
                        name="company"
                        required
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#F07F3C] focus:ring-2 focus:ring-[#F07F3C]/20 outline-none transition-all text-[#0E2038]"
                        placeholder="Nome da empresa"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#0E2038] mb-1.5">
                        Tipo de empresa
                      </label>
                      <select
                        name="companyType"
                        value={formData.companyType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#F07F3C] focus:ring-2 focus:ring-[#F07F3C]/20 outline-none transition-all text-[#0E2038] bg-white"
                      >
                        <option value="">Selecione</option>
                        <option value="escritorio">Escritório</option>
                        <option value="clinica">Clínica / Consultório</option>
                        <option value="concessionaria">Concessionária</option>
                        <option value="loja">Loja / Shopping</option>
                        <option value="predio">Prédio Comercial</option>
                        <option value="galpao">Galpão Logístico</option>
                        <option value="outro">Outro</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#0E2038] mb-1.5">
                      Conte-nos sobre seu desafio atual
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#F07F3C] focus:ring-2 focus:ring-[#F07F3C]/20 outline-none transition-all text-[#0E2038] resize-none"
                      placeholder="Ex: Estou insatisfeito com o serviço atual, preciso de mais padronização..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-[#F07F3C] hover:bg-[#d96a2d] text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-200 shadow-lg shadow-[#F07F3C]/25 hover:shadow-[#F07F3C]/40 active:scale-[0.97] group"
                  >
                    Receber Diagnóstico Gratuito
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </button>

                  <p className="text-center text-xs text-gray-400 mt-3">
                    Seus dados estão seguros. Não compartilhamos com terceiros.
                  </p>
                </form>
              </>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-[#0E2038] mb-3">
                  Diagnóstico Solicitado!
                </h3>
                <p className="text-gray-600 mb-6">
                  Obrigado! Um especialista entrará em contato em breve para agendar 
                  seu diagnóstico gratuito.
                </p>
                <a
                  href="https://wa.me/5547992785824?text=Olá!%20Acabei%20de%20solicitar%20um%20diagnóstico%20pelo%20site."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#F07F3C] font-semibold hover:underline"
                >
                  Falar agora no WhatsApp
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
