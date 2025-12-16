import illustrationIntro from "/images/illustration-intro.svg";

const Hero = () => {
  return (
    <section id="hero" className="relative">
      <div className="mt-10 flex flex-col-reverse items-center gap-10 lg:mt-20 lg:flex-row lg:gap-6">
        <div className="space-y-6 text-center md:pr-10 lg:w-1/2 lg:text-left">
          <h1 className="text-4xl leading-[1.15] font-bold text-[#242D52] lg:text-6xl">
            Bring everyone together to build better products.
          </h1>
          <p className="mx-auto text-base leading-7 text-[#9095A7] md:mx-auto md:text-lg lg:mx-0">
            Manage makes it simple for software teams to plan day-to-day tasks
            while keeping the larger team goals in view.
          </p>
          <div className="pt-4">
            <button className="relative -z-20 cursor-pointer rounded-full bg-[#F25F3A] px-8 py-3 font-medium text-white shadow-lg transition-all duration-300 hover:opacity-80 hover:shadow-xl">
              Get Started
            </button>
          </div>
        </div>
        <div className="-z-20 w-full lg:w-1/2">
          <img
            src={illustrationIntro}
            alt="Statistics and graphics"
            className="h-auto w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
