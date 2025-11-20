import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./ThreeBanners.css";
import lookbookImg from "../../../assets/Image/lookbook.webp";


const BannerCard = ({ img, title, align = "left", link = "#" }) => {
  return (
    <div className="banner-card position-relative overflow-hidden">
      <img src={lookbookImg} alt={title} className="w-100 h-100 object-cover" />
      <div
        className={`banner-overlay d-flex flex-column justify-content-center ${align}`}
      >
        <h3 className="title-banner title-2">
  New <span>Arrivals</span>
</h3>

        <h3 className="banner-title">{title}</h3>
        <a className="bwp-button button-3" href="#">
  Shop Now
</a>

      </div>
    </div>
  );
};

const ThreeBanners = () => {
  return (
    <section className="container-fluid py-5">
      <div className="row g-4">
        <div className="col-12 col-md-4">
          <BannerCard
                img src={lookbookImg} alt="lookbook" className="img-fluid" />
          
        </div>

        <div className="col-12 col-md-4">
        <BannerCard
                img src={lookbookImg} alt="lookbook" className="img-fluid" />
    
        </div>

        <div className="col-12 col-md-4">
        <BannerCard
                img src={lookbookImg} alt="lookbook" className="img-fluid" />
      
        </div>
      </div>
    </section>
  );
};

export default ThreeBanners;
