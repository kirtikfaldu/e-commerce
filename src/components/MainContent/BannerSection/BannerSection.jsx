import React from "react";
import "./BannerSection.css";

// Make sure file names match exactly
import plants from "../../../assets/Image/plants.png";
import dog from "../../../assets/Image/dog.jpg";
import livingroom from "../../../assets/Image/livingroom.jpg";
import chair from "../../../assets/Image/chair.jpg";


import { FaTruck, FaLock, FaHeadset, FaUndo } from "react-icons/fa";

const BannerSection = () => {
  return (
    <div className="hero-section container text-center py-5">
      <h2>#bringlifein</h2>
      <p>Our community has a thing for plant styling. Get inspired.</p>

      {/* Image Grid */}
      <div className="row my-4">
        {[plants, dog, livingroom, chair].map((img, idx) => (
          <div className="col-12 col-md-3 mb-3" key={idx}>
            <img
              src={img}
              alt={`img-${idx}`}
              className="img-fluid rounded"
              style={{ height: "250px", objectFit: "cover" }} // Optional styling
            />
          </div>
        ))}
      </div>

      {/* Feature Icons */}
      <div className="row text-center features">
        <div className="col-6 col-md-3">
          <FaTruck size={30} />
          <h6>Free delivery</h6>
          <p>For all orders above $45</p>
        </div>
        <div className="col-6 col-md-3">
          <FaLock size={30} />
          <h6>Secure payments</h6>
          <p>Confidence on all your devices</p>
        </div>
        <div className="col-6 col-md-3">
          <FaHeadset size={30} />
          <h6>Top-notch support</h6>
          <p>We're here to help you</p>
        </div>
        <div className="col-6 col-md-3">
          <FaUndo size={30} />
          <h6>180 Days Return</h6>
          <p>Return within 180 days</p>
        </div>
      </div>
    </div>
  );
};

export default BannerSection;
