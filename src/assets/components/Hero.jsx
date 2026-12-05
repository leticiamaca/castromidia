import fotomobile from "../../../public/coroa-rainha.png";
import HeroContent from "./HeroContent";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="min-h-screen bg-[#0e0d0d] flex items-center overflow-x-hidden px-6 pt-28 pb-12 lg:px-8 xl:pt-32"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 xl:grid-cols-[minmax(0,1.05fr)_minmax(340px,0.95fr)]">
        <HeroContent />

        <div className="relative flex justify-center xl:justify-end">
          <div className="absolute inset-auto top-[8%] h-[280px] w-[280px] rounded-full bg-[#E8E8E8]/20 blur-[110px] md:h-[360px] md:w-[360px] xl:right-[8%] xl:top-[12%] xl:h-[430px] xl:w-[430px]" />
          <img
            src={fotomobile}
            alt="Logo Castro Mídia"
            className="relative w-[150px] z-10 rounded-[36px] object-cover object-top md:w-[200px] xl:w-[400px]"
          />
        </div>
      </div>
    </section>
  );
}
