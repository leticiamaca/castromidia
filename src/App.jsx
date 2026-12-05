// App.jsx
// Componente raiz. Apenas orquestra as seções.
// Nenhuma section define background — tudo herda o canvas do index.css.

import Header from "./assets/components/Header";
import Hero from "./assets/components/Hero";
import Sobre from "./assets/components/Sobre";
import Servicos from "./assets/components/Servicos";
import Cases from "./assets/components/Cases";
import Contato from "./assets/components/Contato";
import Footer from "./assets/components/Footer";
import TestimonialsCarousel from "./assets/components/Testimonialscarousel";
import Equipe from "./assets/components/Equipe";
import FAQ from "./assets/components/Faq";
import Trafego from "./assets/components/CursoTrafego";
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Equipe />
        <Servicos />
        <Cases />
        <Trafego />
        <TestimonialsCarousel />
        <FAQ />
        <Contato />
      </main>
      <Footer />
    </>
  );
}
