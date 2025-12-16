import bgPattern from "/images/bg-tablet-pattern.svg";

const BackgroundImages = () => {
  return (
    <div className="pointer-events-none absolute top-0 right-0 -z-50 h-full w-full overflow-hidden">
      <img
        className="absolute -top-16 -right-16 w-100 max-w-none md:hidden"
        src={bgPattern}
        alt="background pattern"
      />
      <img
        className="absolute -top-40 -right-40 hidden w-200 max-w-none md:block"
        src={bgPattern}
        alt="background pattern"
      />
    </div>
  );
};

export default BackgroundImages;
