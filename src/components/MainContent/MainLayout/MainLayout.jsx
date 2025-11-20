import React from "react";
import "../MainLayout/MainLayout.css";
import plantsImg from "../../../assets/Image/plant.png"; // use your image

const MainLayout = () => {
  return (
    <section className="container py-5">
      <div className="row align-items-center">
        {/* Left Side */}
        <div className="col-md-6">
          <h2 className="fw-bold">
            Sets for all <em>styles</em>
          </h2>
          <p className="text-muted mt-3">
            Praesent egestas tristique nibh. Sed mollis, eros et ultrices tempus,
            mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Fusce
            convallis metus id felis luctus adipiscing. Integer tincidunt. Etiam
            imperdiet imperdiet orci.
          </p>
          <button className="btn btn-dark mt-3">Shop Collection</button>
        </div>

        {/* Right Side */}
        <div className="col-md-6 text-center">
          <img src={plantsImg} alt="Plants set" className="img-fluid hero-img" />
        </div>
      </div>
    </section>
  );
};

export default MainLayout;
