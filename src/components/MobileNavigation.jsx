import hamburger from "/images/icon-hamburger.svg";
import close from "/images/icon-close.svg";

const MobileNavigation = ({ toggleMenu, onToggleMenu }) => {
  return (
    <>
      {toggleMenu ? (
        <img
          onClick={onToggleMenu}
          className="z-50 md:hidden"
          src={close}
          alt="hamburger"
        />
      ) : (
        <img
          onClick={onToggleMenu}
          className="md:hidden"
          src={hamburger}
          alt="hamburger"
        />
      )}
    </>
  );
};

export default MobileNavigation;
