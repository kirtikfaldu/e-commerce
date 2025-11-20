import React from "react";

const products = [
  { id: 1, title: "A Philippine (Upsell)", price: 80, image: "/images/plant1.jpg" },
  { id: 2, title: "Bought Together", price: 52, image: "/images/plant2.jpg", colors: ["red","blue","green"] },
  { id: 3, title: "Jade Succulent", price: 50, image: "/images/plant3.jpg", colors: ["pink","gray"] },
];

function ProductList() {
  return (
    <div className="row">
      {products.map((item) => (
        <div key={item.id} className="col-md-4 mb-4">
          <ProductCard product={item} />
        </div>
      ))}
    </div>
  );
}

export default ProductList;
