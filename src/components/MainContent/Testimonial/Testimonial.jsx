import React from "react";
import "./Testimonial.css";
import user1 from "../../../assets/Image/user.jpeg";


const Testimonial = () => {
  return (
    <section className="testimonial-section text-center py-5">
      <div className="container">
        {/* Rating Stars */}
        <div className="mb-3">
          {"★".repeat(5)}
        </div>

        {/* Quote */}
        <blockquote className="testimonial-quote fst-italic">
          “ Very happy with flacio; plants arrived in excellent condition, were
          healthy looking with lots of new growth and are thriving! ”
        </blockquote>

        {/* User Info */}
        <div className="testimonial-user mt-4">
          <img src={user1} alt="Ann Smith" className="rounded-circle" width="60" height="60" />
          <h6 className="mt-2">Ann Smith</h6>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
