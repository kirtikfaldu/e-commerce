import React from "react";
import img1 from "../../../assets/image/img1.jpg";
import img2 from "../../../assets/image/img2.jpg";
import img3 from "../../../assets/image/img3.jpg";

const PlantCarousel = () => {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-2">
        #bring<span className="fw-bold">life</span>in
      </h2>
      <p className="text-center text-muted">
        Our community has a thing for plant styling. Get inspired.
      </p>

      {/* Static Images */}
      <div className="row g-3 mt-4">
        <div className="col-md-4 col-12">
          <img src={img1} className="w-100 rounded shadow" alt="Plant 1" />
        </div>
        <div className="col-md-4 col-12">
          <img src={img2} className="w-100 rounded shadow" alt="Plant 2" />
        </div>
        <div className="col-md-4 col-12">
          <img src={img3} className="w-100 rounded shadow" alt="Plant 3" />
        </div>
      </div>

      {/* Features */}
      <div className="row text-center mt-4">
        <div className="col-md-3 col-6">
          <h6>🚚 Free delivery</h6>
          <p className="text-muted small">For all orders above $45</p>
        </div>
        <div className="col-md-3 col-6">
          <h6>💳 Secure payments</h6>
          <p className="text-muted small">Confidence on all your devices</p>
        </div>
        <div className="col-md-3 col-6">
          <h6>🎧 Top-notch support</h6>
          <p className="text-muted small">sayhello@flacio.com</p>
        </div>
        <div className="col-md-3 col-6">
          <h6>🔄 180 Days Return</h6>
          <p className="text-muted small">180 Days Return</p>
        </div>
      </div>
    </div>
  );
};

export default PlantCarousel;
