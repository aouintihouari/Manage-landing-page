const DesktopNavbar = () => {
  return (
    <>
      <nav className="hidden text-blue-950 md:block">
        <ul className="flex">
          <li className="mr-10 cursor-pointer duration-300 hover:text-gray-500 md:mr-5 md:text-sm">
            Pricing
          </li>
          <li className="mr-10 cursor-pointer duration-300 hover:text-gray-500 md:mr-5 md:text-sm">
            Product
          </li>
          <li className="mr-10 cursor-pointer duration-300 hover:text-gray-500 md:mr-5 md:text-sm">
            About Us
          </li>
          <li className="mr-10 cursor-pointer duration-300 hover:text-gray-500 md:mr-5 md:text-sm">
            Careers
          </li>
          <li className="mr-10 cursor-pointer duration-300 hover:text-gray-500 md:mr-5 md:text-sm">
            Community
          </li>
        </ul>
      </nav>
      <button className="hidden h-10 w-40 cursor-pointer items-center justify-center rounded-full bg-orange-400 text-white shadow-2xl transition-all duration-300 hover:opacity-90 lg:flex">
        Get Started
      </button>
    </>
  );
};

export default DesktopNavbar;
