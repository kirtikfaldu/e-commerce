import React from "react";
import "./HeaderCampaignBar.css";

const HeaderCampaignBar = () => {
  return (
    <div className="bwp-header-campar bg-success text-white py-2">
      <div className="container-fluid">
        <div className="d-flex justify-content-between align-items-center">
          <div className="marquee_text_content">
            <a href="#" className="text-white text-decoration-none">
              Free standard delivery on orders over $100
            </a>
          </div>
          <div className="close-campbar" role="button" title="Close">
            ❌
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderCampaignBar;
