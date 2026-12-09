import WhatsAppButton from "./WhatsAppButton";
// TAMANHO DOS CARDS (em pixels): mude só estes dois números.
const LARGURA_CARD = 300;
const ALTURA_FOTO = 340;

// Edite aqui os colaboradores.
// As fotos vão na pasta /public (ex.: public/equipe/colaborador-1.png).
// Deixe "foto" vazio para mostrar o espaço reservado.
const TEAM_DATA = [
  {
    id: 1,
    nome: "Gustavo Castro",
    cargo: "CEO da Agência Castro Mídia e Head de Operações Gerais, responsável pela liderança estratégica, gestão de projetos e desenvolvimento de soluções voltadas ao crescimento e à excelência empresarial",
    foto: "../../../public/gustavo.jpeg",
  },
  {
    id: 2,
    nome: "Nalia Assis",
    cargo: "Head de Conteúdo e Planejamento Estratégico, atuando na gestão de redes sociais, desenvolvimento de estratégias de comunicação e inovação, conectando criatividade e planejamento para fortalecer marcas e potencializar resultados",
    foto: "/natalia.jpeg",
  },
  {
    id: 3,
    nome: "Letícia Marques",
    cargo: "Letícia  designer, diretora artística e programadora web, responsável pelo desenvolvimento visual, criação de identidades digitais e construção de soluções web, unindo criatividade, estratégia e tecnologia",
    foto: "/leticia.jpeg",
  },
  {
    id: 4,
    nome: "Neandro",
    cargo: "Head de Operações de Tráfego Pago, responsável pela gestão e otimização de campanhas nas plataformas Google Ads, Meta Ads e TikTok Ads, desenvolvendo estratégias de mídia orientadas à performance e aos resultados.",
    foto: "/neandro.jpeg",
  },
];

export default function Equipe() {
  return (
    <section id="equipe" className="px-6 py-24 lg:px-8 bg-[#696969]">
      <div className="mx-auto max-w-7xl space-y-14">
        <div className="mx-auto max-w-3xl space-y-5 text-center">
          <div>
            <h2 className="text-4xl font-black text-white md:text-5xl xl:text-[3.6rem]">
              Conheça nosso time
            </h2>
          
          </div>

          <p className="text-base leading-8 text-white md:text-lg">
            As pessoas por trás de cada estratégia, campanha e resultado.
          </p>
        </div>

        {/* flex + justify-center mantém os cards centralizados com qualquer quantidade */}
        <ul className="flex flex-wrap justify-center gap-6">
          {TEAM_DATA.map(({ id, nome, cargo, foto }) => (
            <li
              key={id}
              className="group flex max-w-full flex-col overflow-hidden rounded-2xl border border-[#55565A]/30 bg-[#55565A] shadow-[0_18px_45px_rgba(8,8,8,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#080808]/50"
              style={{ width: LARGURA_CARD }}
            >
              <div
                className="overflow-hidden bg-[#A6A7AA]"
                style={{ height: ALTURA_FOTO }}
              >
                {foto ? (
                  <img
                    src={foto}
                    alt={`Foto de ${nome}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-sm text-[#080808]">
                    Foto em breve
                  </div>
                )}
              </div>

              <div className="border-t border-white/15 px-4 py-5 text-center">
                <h3 className="text-xl font-black text-white">{nome}</h3>
                <p className="mt-1 text-[15px] text-[#E4E4E6]">
                  {cargo}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex justify-center">
          <WhatsAppButton
            text="Falar com nosso time"
            message="Olá! Quero saber mais sobre os serviços."
            arrow
            className="!bg-none !bg-[#080808] !text-white inline-flex items-center justify-center gap-3 rounded-2xl px-7 py-4 text-sm font-extrabold shadow-[0_14px_28px_rgba(8,8,8,0.22)] transition-all duration-300 hover:-translate-y-1 md:text-base"
          />
        </div>
      </div>
    </section>
  );
}