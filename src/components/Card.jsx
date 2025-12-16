const Card = ({ person }) => {
  return (
    <div className="relative h-full cursor-grab rounded-lg bg-gray-100 p-6 pt-12 text-center select-none active:cursor-grabbing lg:p-15">
      <div className="absolute -top-9 left-1/2 h-16 w-16 -translate-x-1/2 transform">
        <img
          src={person.avatar}
          alt={person.name}
          className="h-full w-full rounded-full object-cover"
        />
      </div>
      <h3 className="mt-2 mb-4 text-lg font-bold text-blue-950">
        {person.name}
      </h3>
      <p className="text-neutral-gray text-sm leading-relaxed text-[#9095A7]">
        {person.text}
      </p>
    </div>
  );
};

export default Card;
