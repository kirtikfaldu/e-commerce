import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import StoreAccess from "./components/MainContent/StoreAccess/StoreAccess";
import HeaderCampaignBar from "./components/MainContent/HeaderCampaignBar/HeaderCampaignBar";
import Store from "./components/MainContent/Store";

import HeroSlider from "./components/MainContent/HeroSlider/HeroSlider";
import ThreeBanners from "./components/MainContent/ThreeBanners/ThreeBanners";
import ProductGrid from "./components/MainContent/ProductGrid/ProductGrid";
import Testimonial from "./components/MainContent/Testimonial/Testimonial";
import HeroSection from "./components/MainContent/HeroSection/HeroSection";
import Newsletter from "./components/MainContent/Newsletter/Newsletter";
import PlantCarousel from "./components/MainContent/PlantCarousel/PlantCarousel";
import Footer from "./components/MainContent/Footer/Footer";
import MainLayout from "./components/MainContent/MainLayout/MainLayout";
import ProductPage from "./components/MainContent/ProductPage/ProductPage";
import TopRatedList from "./components/MainContent/TopRatedList/TopRatedList";
import BlogPage from "./components/MainContent/BlogPage";
import Header from "./components/MainContent/header/header";









function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<StoreAccess />} />
        <Route path="/header" element={<HeaderCampaignBar />} />
        <Route path="/store" element={<Store />} />
        <Route path="/Header" element={<Header />} />
        <Route path="/HeroSlider" element={<HeroSlider />} />
        <Route path="/ThreeBanners" element={<ThreeBanners />} />
        <Route path="/ProductGrid" element={<ProductGrid />} />
        <Route path="/Testimonial" element={<Testimonial />} />
        <Route path="/HeroSection" element={<HeroSection />} />
        <Route path="/Newsletter" element={<Newsletter />} />
        <Route path="/MainLayout" element={<MainLayout />} />
        <Route path="/PlantCarousel" element={<PlantCarousel />} />
        <Route path="/Footer" element={<Footer />} />
        <Route path="/store/ProductPage" element={<ProductPage />} />
        <Route path="/TopRatedList" element={<TopRatedList />} />
        <Route path="/BlogPage" element={<BlogPage />} />
    
        
        

      </Routes>
    </BrowserRouter>
  );
}

export default App;
