const MobileNavbar = ({ toggleMenu, onToggleMenu }) => {
  return (
    <>
      {toggleMenu && (
        <>
          <div
            onClick={onToggleMenu}
            className={`${
              toggleMenu
                ? "absolute top-0 left-0 h-screen w-full bg-linear-to-t from-black/50 to-transparent"
                : ""
            }`}
          ></div>
          <nav className="absolute top-20 z-50 flex h-auto w-11/12 flex-col items-center rounded-2xl bg-white p-4 text-center text-blue-950 hover:text-gray-500 md:hidden">
            <ul>
              <li className="my-5">Pricing</li>
              <li className="my-5">Product</li>
              <li className="my-5">About Us</li>
              <li className="my-5">Careers</li>
              <li className="my-5">Community</li>
            </ul>
          </nav>
        </>
      )}
    </>
  );
};

export default MobileNavbar;
