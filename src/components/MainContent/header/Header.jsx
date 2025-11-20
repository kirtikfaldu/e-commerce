import React, { useState } from "react";
import { FiSearch, FiUser } from "react-icons/fi";
import { AiOutlineHeart, AiOutlineShopping } from "react-icons/ai";
import { Link } from "react-router-dom";
import LoginPopup from "../../MainContent/header/LoginPopup"; // Correct import
import "../../MainContent/header/Popup.css"; // CSS for popup

const Header = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showPopup, setShowPopup] = useState(true);

  return (
    <header className="site-header py-2">
      <div className="container-fluid">
        <div className="d-flex align-items-center justify-content-between position-relative">
          {/* LOGO */}
          <div className="site-logo position-absolute start-50 translate-middle-x">
            <Link to="/" className="text-decoration-none">
              <h2 className="m-0">flacio</h2>
            </Link>
          </div>

          {/* RIGHT ICONS */}
          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-link p-0 icon-btn" aria-label="Search">
              <FiSearch size={18}/>
            </button>

            {/* Account button */}
            <button
              className="btn btn-link p-0 icon-btn"
              aria-label="Account"
              onClick={() => setShowLogin(true)}
            >
              <FiUser size={18}/>
            </button>

            <Link className="btn btn-link p-0 icon-btn position-relative" to="/wishlist">
              <AiOutlineHeart size={18}/>
              <span className="badge bg-dark rounded-pill count">2</span>
            </Link>

            <Link className="btn btn-link p-0 icon-btn position-relative" to="/cart">
              <AiOutlineShopping size={20}/>
              <span className="badge bg-dark rounded-pill count">3</span>
            </Link>
            
          </div>
        </div>
      </div>

      {/* Login Popup */}
      {showLogin && (
        <div className="popup-overlay">
          <div className="popup-box">
            <button className="btn-close" onClick={() => setShowLogin(false)}></button>
            {showPopup && <LoginPopup onClose={() => setShowPopup(false)} />}

          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
