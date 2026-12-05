// components/FAQ.jsx

import { useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import WhatsAppButton from "./WhatsAppButton";

// Edite aqui as perguntas e respostas.
const PERGUNTAS = [
  {
    pergunta: "Quais serviços vocês oferecem?",
    resposta:
      "Google Ads, Meta Ads, gestão comercial, relatórios e análise, estratégia de conteúdo e produção de vídeo.",
  },
  {
    pergunta: "Em quanto tempo vejo resultados?",
    resposta:
      "O prazo varia conforme o segmento, o investimento e o momento da empresa. No diagnóstico, alinhamos expectativas e metas.",
  },
  {
    pergunta: "Qual o investimento mínimo em anúncios?",
    resposta:
      "Depende dos objetivos e do mercado de cada negócio. Fale com a nossa equipe para receber uma recomendação.",
  },
  {
    pergunta: "Como acompanho o desempenho das campanhas?",
    resposta:
      "Por meio de relatórios com as métricas que importam, como CPL, ROAS, CAC e taxa de conversão.",
  },
  {
    pergunta: "Como começo?",
    resposta:
      "Chame a gente no WhatsApp e peça o seu diagnóstico gratuito.",
  },
];

export default function FAQ() {
  const [aberta, setAberta] = useState(null);

  return (
    <section id="faq" className="px-6 py-24 lg:px-8 bg-[#55565A]">
      <div className="max-w-3xl mx-auto">
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <p className="font-body text-xs tracking-widest uppercase text-[#E4E4E6] mb-3">
            Tire suas dúvidas
          </p>
          <div className="divider !bg-none !bg-[#E4E4E6]" />
          <h2 className="font-display text-2xl md:text-4xl text-white">
            Perguntas frequentes
          </h2>
        </Motion.div>

        <div className="space-y-3">
          {PERGUNTAS.map(({ pergunta, resposta }, i) => {
            const ativa = aberta === i;
            return (
              <div
                key={pergunta}
                className="overflow-hidden rounded-2xl border border-white/15 bg-[#080808]/30"
              >
                <button
                  type="button"
                  onClick={() => setAberta(ativa ? null : i)}
                  aria-expanded={ativa}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-white transition-colors hover:bg-white/5"
                >
                  {pergunta}
                  <span
                    aria-hidden
                    className={`text-2xl leading-none text-[#E4E4E6] transition-transform duration-300 ${ativa ? "rotate-45" : ""}`}
                  >
                    +
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {ativa && (
                    <Motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm leading-7 text-[#E4E4E6] md:text-base">
                        {resposta}
                      </p>
                    </Motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center mt-12">
          <WhatsAppButton
            text="Ainda tenho dúvidas"
            message="Olá! Tenho uma dúvida sobre os serviços."
            arrow
            className="!bg-none !bg-[#E4E4E6] !text-[#080808] inline-flex items-center justify-center gap-3 rounded-2xl px-7 py-4 text-sm font-extrabold shadow-[0_14px_28px_rgba(8,8,8,0.28)] transition-all duration-300 hover:-translate-y-1 md:text-base"
          />
        </div>
      </div>
    </section>
  );
}


