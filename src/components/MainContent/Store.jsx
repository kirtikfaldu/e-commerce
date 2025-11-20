import React from "react";

// Components
import HeaderCampaignBar from "./HeaderCampaignBar/HeaderCampaignBar";
import HeaderTopbar from "./HeaderTopbar/HeaderTopbar";

import HeroSlider from "./HeroSlider/HeroSlider";
import ThreeBanners from "./ThreeBanners/ThreeBanners";
import DecorateSection from "./DecorateSection/DecorateSection";
import ProductGrid from "./ProductGrid/ProductGrid";
import Testimonial from "./Testimonial/Testimonial";
import HeroSection from "./HeroSection/HeroSection";
import Newsletter from "./Newsletter/Newsletter";
import PlantCarousel from "./PlantCarousel/PlantCarousel";
import Footer from "./Footer/Footer";
import Header from "./header/header";

const Store = () => {
  return (
    <>
      <HeaderCampaignBar />
      <HeaderTopbar />
      <Header />
      <HeroSlider />
      <ThreeBanners />
      <DecorateSection />
      <ProductGrid />
      <Testimonial />
      <HeroSection />
      <Newsletter />
      <PlantCarousel />
      <Footer />
    </>
  );
};

export default Store;
