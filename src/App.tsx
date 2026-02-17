import { Route, Routes } from "react-router-dom";
import { About } from "./components/About";
import { CTA } from "./components/CTA";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Portfolio } from "./components/Portfolio";
import { Services } from "./components/Services";
import { Stats } from "./components/Stats";
import { TechStack } from "./components/TechStack";
import { NavbarWrapper } from "./components/wrapper/NavbarWrapper";
import { ScrollToTop } from "./components/wrapper/ScrollToTop";
import ComingSoon from "./components/error-page/ComingSoon";
import { PortfolioDetail } from "./layouts/ProjectDetail";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden">
      <NavbarWrapper />
      <ScrollToTop />
      <Routes>
        {/* HOME */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Stats />
              <TechStack />
              <Services />
              <Portfolio />
              <Features />
              <CTA />
            </>
          }
        />

        {/* ABOUT ME */}
        <Route path="/about" element={<About />} />

        {/* PORTOFOLIO */}
        <Route path="/portofolio/:slug" element={<PortfolioDetail />} />

        <Route path="/coming-soon" element={<ComingSoon />} />
      </Routes>
      <Footer />
    </div>
  );
}
