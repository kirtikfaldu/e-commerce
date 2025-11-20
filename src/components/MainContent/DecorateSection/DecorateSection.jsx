import React from "react";
import { FaLeaf, FaTruck, FaSeedling } from "react-icons/fa";
import plantImg from "../../../assets/Image/plant.png"; // <-- put your image in src/assets
import "../DecorateSection/DecorateSection.css";


const DecorateSection = () => {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="row align-items-center">
          {/* Left Text Content */}
          <div className="col-md-6">
            <h2 className="fw-bold">
              Decorate your home <em>with plants</em>
            </h2>
            <p className="text-muted">
              Proesent egestas tristique nibh. Sed mollis, eros et ultrices tempus,
              mauris quam aliquam risus, non egestas quam elit id nunc. 
            </p>

            {/* Features */}
            <div className="d-flex align-items-start mb-3">
              <FaLeaf className="fs-3 text-success me-3" />
              <div>
                <h5 className="mb-1">Unbeatable quality</h5>
                <small className="text-muted">Greater productivity and relaxation</small>
              </div>
            </div>

            <div className="d-flex align-items-start mb-3">
              <FaTruck className="fs-3 text-success me-3" />
              <div>
                <h5 className="mb-1">Delivery to your door</h5>
                <small className="text-muted">Better mental wellbeing and happiness</small>
              </div>
            </div>

            <div className="d-flex align-items-start">
              <FaSeedling className="fs-3 text-success me-3" />
              <div>
                <h5 className="mb-1">Bring nature into your life</h5>
                <small className="text-muted">Greater productivity and relaxation</small>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="col-md-6 text-center">
            <img
              src={plantImg}
              alt="Plant Decoration"
              className="img-fluid"
              style={{ maxHeight: "400px" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DecorateSection;
