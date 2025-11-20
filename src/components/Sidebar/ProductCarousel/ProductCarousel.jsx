import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css"

function ProductCarousel() {
  const images = [
    "https://wpbingo-flacio.myshopify.com/cdn/shop/files/10-2.jpg?v=1727684825",
    "https://wpbingo-flacio.myshopify.com/cdn/shop/files/10-5.jpg?v=1727684825",
    "https://wpbingo-flacio.myshopify.com/cdn/shop/files/10-8.jpg?v=1727684825",
    "https://wpbingo-flacio.myshopify.com/cdn/shop/files/360-1.jpg?v=1728275238",
    "https://wpbingo-flacio.myshopify.com/cdn/shop/files/360-2.jpg?v=1728275238",
    "https://wpbingo-flacio.myshopify.com/cdn/shop/files/360-3.jpg?v=1728275238",
    "https://wpbingo-flacio.myshopify.com/cdn/shop/files/360-4.jpg?v=1728275238",
    "https://wpbingo-flacio.myshopify.com/cdn/shop/files/360-5.jpg?v=1728275238",
    "https://wpbingo-flacio.myshopify.com/cdn/shop/files/360-6.jpg?v=1728275238",
    "https://wpbingo-flacio.myshopify.com/cdn/shop/files/360-7.jpg?v=1728275238",
    "https://wpbingo-flacio.myshopify.com/cdn/shop/files/360-8.jpg?v=1728275238",
    "https://wpbingo-flacio.myshopify.com/cdn/shop/files/360-9.jpg?v=1728275238",
    "https://wpbingo-flacio.myshopify.com/cdn/shop/files/360-10.jpg?v=1728275238",
    "https://wpbingo-flacio.myshopify.com/cdn/shop/files/360-11.jpg?v=1728275238",
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  return (
    <div className="container my-4">
      <Slider {...settings}>
        {images.map((src, index) => (
          <div key={index} className="text-center">
            <img
              src={src}
              alt={`Product ${index + 1}`}
              className="img-fluid rounded shadow-sm"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default ProductCarousel;
