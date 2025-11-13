import React from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import Categories from "../components/Categories";
import ProductGrid from "../components/ProductGrid";
import OfferBanner from "../components/OfferBanner";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <Categories />
      <ProductGrid />
      <OfferBanner />
      <Footer />
    </>
  );
}

export default Home;
