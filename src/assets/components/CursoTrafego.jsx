// components/CursoTrafego.jsx

import { motion as Motion } from "framer-motion";
import WhatsAppButton from "./WhatsAppButton";

// Salve a foto na pasta /public e coloque o nome do arquivo aqui.
const FOTO_CURSO = "/curso-trafego.jpeg";

export default function CursoTrafego() {
  return (
    <section id="curso" className="px-6 py-24 lg:px-8 bg-[#A6A7AA]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 lg:gap-16">
        {/* Foto */}
        <Motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-[520px] overflow-hidden rounded-[28px] border border-[#080808]/15 bg-[#55565A] shadow-[0_24px_70px_rgba(8,8,8,0.25)]"
        >
          <img
            src={FOTO_CURSO}
            alt="Curso de Tráfego Pago para Negócios Locais"
            loading="lazy"
            className="aspect-[4/5] w-full object-cover object-center"
          />
        </Motion.div>

        {/* Texto */}
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 text-center md:text-left"
        >
          <h2 className="font-display text-2xl text-[#080808] lg:text-4xl">
            Curso de Tráfego Pago para Negócios Locais
          </h2>

          <div className="mx-auto h-[3px] w-16 bg-[#080808] md:mx-0" />

          <p className="text-base leading-8 text-[#080808] md:text-lg">
            Aprenda a criar campanhas estratégicas no Meta Ads, construir funis
            de vendas, desenvolver criativos de alta conversão e utilizar o
            Google Meu Negócio para fortalecer sua presença local.
          </p>

          <p className="text-base leading-8 text-[#1D1E20] md:text-lg">
            Uma formação prática para anunciar com inteligência, atrair clientes
            e potencializar os resultados do seu negócio.
          </p>

          <WhatsAppButton
            text="Quero saber sobre o curso"
            message="Olá! Quero saber mais sobre o Curso de Tráfego Pago para Negócios Locais."
            arrow
            className="!bg-none !bg-[#080808] !text-white inline-flex items-center justify-center gap-3 rounded-2xl px-7 py-4 text-sm font-extrabold shadow-[0_14px_28px_rgba(8,8,8,0.22)] transition-all duration-300 hover:-translate-y-1 md:text-base"
          />
        </Motion.div>
      </div>
    </section>
  );
}