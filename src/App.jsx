import { useState } from "react";
import { LangProvider } from "./i18n";
import { CartProvider } from "./context/CartContext";
import { ToastProvider } from "./context/ToastContext";

import Preloader from "./components/layout/Preloader";
import ScrollProgress from "./components/layout/ScrollProgress";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import FloatingActions from "./components/layout/FloatingActions";

import Hero from "./components/sections/Hero";
import Marquee from "./components/sections/Marquee";
import About from "./components/sections/About";
import Categories from "./components/sections/Categories";
import Menu from "./components/sections/Menu";
import CustomOrder from "./components/sections/CustomOrder";
import Gallery from "./components/sections/Gallery";
import Stats from "./components/sections/Stats";
import Reviews from "./components/sections/Reviews";
import Branches from "./components/sections/Branches";
import Faq from "./components/sections/Faq";
import Contact from "./components/sections/Contact";

import CartDrawer from "./components/ui/CartDrawer";
import CheckoutModal from "./components/ui/CheckoutModal";

export default function App() {
  // Kategoriya filtri Categories va Menu o'rtasida bo'lishiladi
  const [cat, setCat] = useState("all");

  return (
    <LangProvider>
      <ToastProvider>
        <CartProvider>
          <Preloader />
          <ScrollProgress />
          <Navbar />

          <main>
            <Hero />
            <Marquee />
            <About />
            <Categories onPick={setCat} />
            <Menu cat={cat} onCat={setCat} />
            <CustomOrder />
            <Gallery />
            <Stats />
            <Reviews />
            <Branches />
            <Faq />
            <Contact />
          </main>

          <Footer />

          <FloatingActions />
          <CartDrawer />
          <CheckoutModal />
        </CartProvider>
      </ToastProvider>
    </LangProvider>
  );
}
