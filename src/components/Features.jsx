import bgTabletPattern from "/images/bg-tablet-pattern.svg";

const features = [
  {
    id: "01",
    title: "Track company-wide progress",
    description:
      "See how your day-to-day tasks fit into the wider vision. Go from tracking progress at the milestone level all the way done to the smallest of details. Never lose sight of the bigger picture again.",
  },
  {
    id: "02",
    title: "Advanced built-in reports",
    description:
      "Set internal delivery estimates and track progress toward company goals. Our customisable dashboard helps you build out the reports you need to keep key stakeholders informed.",
  },
  {
    id: "03",
    title: "Everything you need in one place",
    description:
      "Stop jumping from one service to another to communicate, store files, track tasks and share documents. Manage offers an all-in-one team productivity solution.",
  },
];

const Features = () => {
  return (
    <section className="relative py-16 md:py-16 lg:py-28">
      <div className="absolute -z-30 hidden md:-top-100 md:-left-170 md:block lg:top-30 lg:-left-80 lg:-translate-x-1/2 lg:translate-y-1/4">
        <img
          src={bgTabletPattern}
          alt="bg table"
          className="w-200 max-w-none"
        />
      </div>
      <div className="mx-auto">
        <div className="grid-cols-1 gap-y-12 md:flex md:grid-cols-2 md:flex-col md:gap-x-24 lg:grid lg:gap-x-32">
          <div className="text-center md:pr-12 md:text-left lg:text-left">
            <h2 className="text-center text-3xl leading-tight font-bold text-blue-950 md:text-4xl lg:text-left">
              What’s different about Manage?
            </h2>
            <p className="mt-6 text-center leading-7 text-[#9095A7] lg:w-8/12 lg:text-left">
              Manage provides all the functionality your team needs, without the
              complexity. Our software is tailor-made for modern digital product
              teams.
            </p>
          </div>
          <div className="flex flex-col space-y-10">
            {features.map((feature) => (
              <div key={feature.id} className="relative my-8 md:my-0">
                <div className="-ml-6 flex w-screen items-center rounded-r-full bg-orange-50 py-2 pr-6 pl-6 md:ml-0 md:p-0 lg:bg-transparent">
                  <span className="mr-4 shrink-0 rounded-full bg-orange-400 px-6 py-2 font-bold text-white md:mr-8">
                    {feature.id}
                  </span>
                  <h3 className="text-sm font-bold text-blue-950 md:text-lg">
                    {feature.title}
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-7 text-[#9095A7]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
