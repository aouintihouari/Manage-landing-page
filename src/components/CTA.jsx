import bgDesktop from "/images/bg-simplify-section-desktop.svg";
import bgMobile from "/images/bg-simplify-section-mobile.svg";

const CTA = () => {
  return (
    <section className="relative w-screen bg-orange-400">
      <div className="pointer-events-none absolute inset-0">
        <img
          src={bgMobile}
          alt="background mobile"
          className="top-0 left-0 hidden h-full w-full object-cover"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 block">
        <img
          src={bgDesktop}
          alt="background desktop"
          className="h-full w-full object-cover object-center"
        />
      </div>
      <div className="relative z-10 container mx-auto px-6 py-20 md:px-32 md:py-16">
        <div className="flex flex-col items-center justify-between text-center lg:flex-row lg:text-left">
          <h2 className="mb-8 max-w-lg text-2xl leading-tight font-bold text-white md:mb-0 md:text-4xl">
            Simplify how your team works today.
          </h2>
          <div className="mt-10 shrink-0">
            <button className="hover:text-bright-red/70 rounded-full bg-white px-8 py-3 font-bold text-orange-400 shadow-lg transition-colors duration-300">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
