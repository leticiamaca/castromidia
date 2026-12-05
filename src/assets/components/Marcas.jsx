// components/Marcas.jsx

import { motion as Motion } from "framer-motion";

// Coloque os logos em /public/marcas e informe o caminho em "logo".
// Sem logo, o nome da marca aparece no lugar.
const MARCAS = [
  { id: 1, nome: "Marca 1", logo: "" },
  { id: 2, nome: "Marca 2", logo: "" },
  { id: 3, nome: "Marca 3", logo: "" },
  { id: 4, nome: "Marca 4", logo: "" },
  { id: 5, nome: "Marca 5", logo: "" },
  { id: 6, nome: "Marca 6", logo: "" },
  { id: 7, nome: "Marca 7", logo: "" },
  { id: 8, nome: "Marca 8", logo: "" },
];

export default function Marcas() {
  return (
    <section id="marcas" className="px-6 py-24 lg:px-8 bg-[#A6A7AA]">
      <div className="max-w-7xl mx-auto">
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <p className="font-body text-xs tracking-widest uppercase text-[#080808] mb-3">
            Quem confia na gente
          </p>
          <div className="divider !bg-none !bg-[#080808]" />
          <h2 className="font-display text-2xl md:text-4xl text-[#080808]">
            Marcas que atendemos
          </h2>
        </Motion.div>

        <ul className="flex flex-wrap justify-center gap-5">
          {MARCAS.map(({ id, nome, logo }, i) => (
            <Motion.li
              key={id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="flex h-28 w-[calc(50%-0.625rem)] items-center justify-center rounded-2xl border border-[#55565A]/25 bg-[#E9E9EB] p-6 md:w-[calc(25%-0.94rem)]"
            >
              {logo ? (
                <img
                  src={logo}
                  alt={nome}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain grayscale transition duration-300 hover:grayscale-0"
                />
              ) : (
                <span className="font-display text-sm text-[#55565A]">{nome}</span>
              )}
            </Motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}