import React from "react";
import "./Newsletter.css";
import 'bootstrap/dist/css/bootstrap.min.css';

const Newsletter = () => {
  return (
    <section className="newsletter-section text-center py-5">

      <div className="container">
        <h2 className="mb-3">Sign Up To Our Newsletter</h2>
        <p className="mb-4">
          Stay up to date on the latest news with our carefully curated newsletters.
        </p>
        <form className="d-flex justify-content-center">
  <div className="input-group" style={{ maxWidth: "400px" }}>
    <input
      type="email"
      className="form-control"
      placeholder="Email address..."
      required
    />
    <button className="btn btn-dark" type="submit">
      Submit
    </button>
  </div>
</form>

      </div>
    </section>
  );
};

export default Newsletter;
