import React from "react";
import { FaHeart, FaShoppingCart, FaEye } from "react-icons/fa";
import tigerAloe from "../../../assets/Image/tiger-aloe.jpg";
import plant1 from "../../../assets/Image/plant1.jpg";
import plant2 from "../../../assets/Image/plant2.jpg";
import plant3 from "../../../assets/Image/plant3.jpg"
const products = [
  { id: 1, title: "Tiger aloe", price: "$50.00", img: tigerAloe },
  { id: 4, title: "Areca Palm", price: "$45.00", img: plant1 },
  { id: 5, title: "Money Plant", price: "$40.00", img: plant2 },
  { id: 6, title: "Spider Plant", price: "$35.00", img: plant3 },
];

export default function ProductGrid() {
  return (
    <div className="container py-5">
        <div classn="product-media d-flex align-items-start text-center position-relative">
        <h5 className="fw-light">Top <strong>Rating</strong> / Best <strong>Selling</strong></h5>
      </div>
      <div className="row g-4">
        {products.map((product) => (
          <div key={product.id} className="col-6 col-md-4 col-lg-3">
            <div className="product-card text-center">
              {product.tag && <span className="badge bg-danger position-absolute m-2">{product.tag}</span>}
              <img src={product.img} className="img-fluid rounded" alt={product.title} />
              <div className ="product-icons d-flex flex-column gap-2 position-absolute">
                <FaEye size={24} color="black" />
                <FaHeart size={24} color="red" />
                <FaShoppingCart size={24} color="green" />
              </div>
              <h6 className="mt-3">{product.title}</h6>
              <p className="text-muted">{product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
