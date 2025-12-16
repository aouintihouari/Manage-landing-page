import DesktopNavbar from "./DesktopNavbar";
import MobileNavbar from "./MobileNavbar";
import MobileNavigation from "./MobileNavigation";

import logo from "/images/logo.svg";

const Header = ({ toggleMenu, onToggleMenu }) => {
  return (
    <header className="flex items-center justify-between font-bold">
      <MobileNavbar toggleMenu={toggleMenu} onToggleMenu={onToggleMenu} />
      <img className="h-5 w-auto" src={logo} alt="logo" />
      <DesktopNavbar />
      <MobileNavigation toggleMenu={toggleMenu} onToggleMenu={onToggleMenu} />
    </header>
  );
};

export default Header;
