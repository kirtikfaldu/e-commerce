import React from "react";
import "../HeroSlider/HeroSlider.css";
import sliderImg1 from "../../../assets/Image/slider-1.png";
import sliderImg2 from "../../../assets/Image/slider-2.png";
import sliderImg3 from "../../../assets/Image/slider-3.png";

const HeroSlider = () => {
  return (
    <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">
      
      {/* Indicators (Dots) */}
      <div className="carousel-indicators custom-indicators">
        <button
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide-to="0"
          className="active"
          aria-current="true"
          aria-label="Slide 1"
        ></button>
        <button
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide-to="1"
          aria-label="Slide 2"
        ></button>
        <button
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide-to="2"
          aria-label="Slide 3"
        ></button>
      </div>

      {/* Slides */}
      <div className="carousel-inner">
        
        {/* Slide 1 */}
        <div className="carousel-item active">
          <img src={sliderImg1} className="d-block w-100" alt="Gifts We Love" />
          <div className="carousel-caption d-flex flex-column align-items-center justify-content-center text-center">
            <p className="text-uppercase fw-light mb-1" style={{ letterSpacing: "2px" }}>
              Sale up to 30% Off
            </p>
            <h1 className="display-4 fw-bold">Gifts We Love</h1>
            <p className="mb-4">
              Patch helps you discover the best plants for your space, delivers them to your door and helps you look after them.
            </p>
            <div>
              <a href="#" className="btn btn-light btn-lg mx-2">Shop indoor</a>
              <a href="#" className="btn btn-outline-light btn-lg mx-2">Shop outdoor</a>
            </div>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item">
          <img src={sliderImg2} className="d-block w-100" alt="New Arrivals" />
          <div className="carousel-caption d-flex flex-column align-items-center justify-content-center text-center">
            <p className="text-uppercase fw-light mb-1" style={{ letterSpacing: "2px" }}>
              New Collection
            </p>
            <h1 className="display-4 fw-bold">Fresh Arrivals</h1>
            <p className="mb-4">
              Discover the latest plants to brighten your home and garden.
            </p>
            <div>
              <a href="#" className="btn btn-light btn-lg mx-2">Shop Now</a>
              <a href="#" className="btn btn-outline-light btn-lg mx-2">Learn More</a>
            </div>
          </div>
        </div>

        {/* Slide 3 */}
        <div className="carousel-item">
          <img src={sliderImg3} className="d-block w-100" alt="Outdoor Specials" />
          <div className="carousel-caption d-flex flex-column align-items-center justify-content-center text-center">
            <p className="text-uppercase fw-light mb-1" style={{ letterSpacing: "2px" }}>
              Outdoor Collection
            </p>
            <h1 className="display-4 fw-bold">Garden Essentials</h1>
            <p className="mb-4">
              Everything you need to create your perfect outdoor space.
            </p>
            <div>
              <a href="#" className="btn btn-light btn-lg mx-2">Shop outdoor</a>
              <a href="#" className="btn btn-outline-light btn-lg mx-2">View Deals</a>
            </div>
          </div>
        </div>

      </div>

      {/* Controls */}
      <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
      </button>
    </div>
  );
};

export default HeroSlider;
