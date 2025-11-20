import React from "react";






const ProductPage = () => {
  return (
    <div className="container my-4">
      <div className="row">
        {/* Left Sidebar */}
        <div className="col-md-3">
          <TopRatedList />
        </div>

        {/* Product Details */}
        <div className="col-md-9">
          <div className="row">
            <div className="col-md-5">
            <img src={plant3} alt="Plant 3" />


            </div>

            <div className="col-md-7">
              <h3>Jade Succulent</h3>
              <h4 className="text-danger">$60.00 - $153.00</h4>

              <p className="text-success">In stock</p>
              <p>
                31 sold in last 18 hours <br />
                39 people are viewing this right now
              </p>

              <p className="text-muted">
                Curabitur egestas malesuada volutpat. Nunc vel vestibulum odio,
                ac pellentesque lacus...
              </p>

              <div className="mb-3">
                <label className="form-label">Select Variant</label>
                <select className="form-select">
                  <option>Tiger Aloe - $153.00</option>
                  <option>Peace Lily - $60.00</option>
                </select>
              </div>

              <button className="btn btn-primary">Add to Cart</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
