import React from "react";
import "./Footer.css";
import mastercard from "../../../assets/Image/mastercard.png";
import visa from "../../../assets/Image/visa.png";
import amex from "../../../assets/Image/amex.png";
import paypal from "../../../assets/Image/paypal.png";
import clearpay from "../../../assets/Image/clearpay.png";

import { FaFacebookF, FaTwitter, FaInstagram, FaTiktok } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer-green text-light pt-5 pb-3">
      <div className="container">
        <div className="row">
          {/* Company Section */}
          <div className="col-md-3">
            <h5 className="mb-3">COMPANY</h5>
            <ul className="list-unstyled">
              <li>About</li>
              <li>Careers</li>
              <li>Press</li>
              <li>Corporate Orders</li>
              <li>Refer a Friend</li>
              <li>Our Guarantee</li>
            </ul>
          </div>

          {/* Support Section */}
          <div className="col-md-3">
            <h5 className="mb-3">SUPPORT</h5>
            <ul className="list-unstyled">
              <li>Help + FAQs</li>
              <li>Track Your Order</li>
              <li>Shipping</li>
              <li>Returns</li>
              <li>Contact Support</li>
            </ul>
          </div>

          {/* Plant Questions */}
          <div className="col-md-3">
            <h5 className="mb-3">PLANT QUESTIONS?</h5>
            <ul className="list-unstyled">
              <li>Plant Care Tips</li>
              <li>Plant Life Blog</li>
              <li>Vera Plant Care App</li>
              <li>Meet Plant Mom</li>
              <li>Contact the Grow-How™ Team</li>
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div className="col-md-3">
            <h5 className="mb-3">STAY IN THE LOOP</h5>
            <p>
              Stay in the loop with special offers, plant-parenting tips, and
              more.
            </p>
            <div className="mb-3">
              <div
                className="line"
              />

            </div>
            <div className="d-flex gap-3 social-icons">
              <FaFacebookF />
              <FaTwitter />
              <FaInstagram />
              <FaTiktok />
            </div>
          </div>
        </div>

        <hr className="bg-light" />

        {/* Bottom Section */}
        <div className="d-flex align-items-center flex-wrap">
          <p className="mb-0">© 2024 Flacio Store</p>
          <div className="payment-icons d-flex gap-2 ms-auto">
            <img src={mastercard} alt="Mastercard" height="30" />
            <img src={visa} alt="Visa" height="30" />
            <img src={amex} alt="Amex" height="30" />
            <img src={paypal} alt="Paypal" height="30" />
            <img src={clearpay} alt="Clearpay" height="30" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
