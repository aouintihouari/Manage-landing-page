import { useState } from "react";

import logoWhite from "/images/logo-white.svg";
import SocialIcon from "./SocialIcon";
import FooterLink from "./FooterLink";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email submitted:", email);
    setEmail("");
  };

  return (
    <footer className="bg-gray-950 py-12 text-white lg:py-16">
      <div className="container mx-auto px-6 md:px-12 lg:px-32">
        <div className="flex flex-col-reverse gap-12 lg:grid lg:grid-cols-[1.5fr_1fr_1fr_1.5fr] lg:gap-x-4 lg:gap-y-0">
          <div className="flex flex-col-reverse items-center justify-between gap-12 lg:col-span-1 lg:flex-col lg:items-start lg:gap-0">
            <div className="lg:mb-auto">
              <img src={logoWhite} alt="Manage" className="h-6 lg:h-8" />
            </div>
            <div className="flex space-x-4 lg:space-x-3">
              <SocialIcon platform="facebook" />
              <SocialIcon platform="youtube" />
              <SocialIcon platform="twitter" />
              <SocialIcon platform="pinterest" />
              <SocialIcon platform="instagram" />
            </div>
          </div>
          <div className="flex justify-around text-sm text-white lg:col-span-2 lg:justify-start lg:gap-24">
            <ul className="space-y-3">
              <FooterLink text="Home" />
              <FooterLink text="Pricing" />
              <FooterLink text="Products" />
              <FooterLink text="About Us" />
            </ul>
            <ul className="space-y-3">
              <FooterLink text="Careers" />
              <FooterLink text="Community" />
              <FooterLink text="Privacy Policy" />
            </ul>
          </div>
          <div className="flex flex-col justify-between lg:col-span-1">
            <form onSubmit={handleSubmit} className="flex w-full gap-2">
              <input
                type="email"
                placeholder="Updates in your inbox..."
                className="focus:ring-bright-red w-full rounded-full bg-white px-4 py-3 text-sm text-blue-950 focus:ring-2 focus:outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-orange-400 px-6 py-3 text-sm font-bold text-white shadow-lg transition-colors hover:bg-orange-400"
              >
                GO
              </button>
            </form>
            <div className="text-neutral-gray mt-auto hidden text-right text-sm lg:block">
              Copyright 2025. All Rights Reserved
            </div>
          </div>
        </div>
        <div className="text-neutral-gray mt-12 text-center text-sm lg:hidden">
          Copyright 2025. All Rights Reserved
        </div>
      </div>
    </footer>
  );
};

export default Footer;
