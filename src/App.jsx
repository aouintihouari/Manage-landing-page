import { useState } from "react";

import {
  Header,
  Hero,
  BackgroundImages,
  Features,
  Testimonials,
  CTA,
  Footer,
} from "./components";

const App = () => {
  const [toggleMenu, setToggleMenu] = useState(false);
  const handleToggleMenu = () => setToggleMenu(!toggleMenu);

  return (
    <>
      <main className="font-be-vietnam relative min-h-screen overflow-x-hidden p-6 md:px-15 md:py-15 lg:px-40 xl:px-80">
        <BackgroundImages />
        <Header toggleMenu={toggleMenu} onToggleMenu={handleToggleMenu} />
        <Hero />
        <Features />
        <Testimonials />
      </main>
      <CTA />
      <Footer />
    </>
  );
};

export default App;
