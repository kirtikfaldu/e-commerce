import React from "react";
import "./HeaderTopbar.css"; // Custom styles if needed


const HeaderTopbar = () => {
  return (
    <div className="bwp-header-topbar bg-light border-bottom py-2">
      <div className="container-fluid px-4">
        <div className="row justify-content-between align-items-center">
          {/* Left section: Location & Email */}
          <div className="col-md-auto d-flex gap-4 text-secondary">
            <div className="d-flex align-items-center gap-2">
              <a href="#" className="text-decoration-none text-secondary">Find Store</a>
            </div>
            <div className="d-flex align-items-center gap-2">
              
              <a href="#" className="text-decoration-none text-secondary">sayhello@demati.com</a>
            </div>
          </div>

          {/* Right section: Currency & Language */}
          <div className="col-md-auto d-flex gap-3">
            <select className="form-select form-select-sm w-auto">
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
            </select>

            <select className="form-select form-select-sm w-auto">
              <option value="en">English</option>
              <option value="ar">العربية</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderTopbar;
