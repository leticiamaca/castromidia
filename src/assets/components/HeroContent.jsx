import WhatsAppButton from "./WhatsAppButton";
import HeroStats from "./HeroStats";

export default function HeroContent() {
  return (
    <div className="z-10 flex flex-col items-start gap-6">
      <p className="text-sm md:text-base uppercase tracking-[0.34em] text-[#E8E8E8] font-medium">
        Agência de marketing
      </p>

      <div className="max-w-3xl space-y-4">
        <h1 className="text-3xl font-black leading-[1.02] text-white md:text-6xl xl:text-[3.5rem]">
        Transforme sua presença digital em oportunidades {" "}
          <span className="text-gradient">reais de negócio.</span>
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-slate-300 md:text-xl xl:text-2xl">
        Estratégias inteligentes de tráfego pago, desenvolvidas para posicionar sua marca, alcançar o público certo e potencializar seus resultados.
        </p>
      </div>

      <WhatsAppButton
        text="Falar com um especialista"
        message="Olá! Quero saber mais sobre os serviços."
        arrow
        className="inline-flex items-center justify-center gap-3 rounded-2xl px-7 py-4 text-sm font-extrabold shadow-[0_14px_28px_rgba(207,205,211,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(207,205,211,0.22)] md:text-base"
      />

      <HeroStats />
    </div>
  );
}
