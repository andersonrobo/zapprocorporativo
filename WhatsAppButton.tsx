import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/5547992785824?text=Olá!%20Gostaria%20de%20solicitar%20um%20diagnóstico%20operacional%20da%20Zap%20Pro."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#25D366] hover:bg-[#1fb855] text-white pl-5 pr-6 py-3.5 rounded-full shadow-xl shadow-[#25D366]/30 hover:shadow-[#25D366]/50 transition-all duration-300 group"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="text-sm font-semibold hidden sm:inline">Fale Conosco</span>
    </a>
  );
}
