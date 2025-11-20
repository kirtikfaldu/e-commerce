import React from "react";

const products = [
  { name: "Tiger Aloe", price: "$150.00" },
  { name: "The Beginner Set", price: "$130.00" },
  { name: "Ruby Rubber Tree", price: "$51.00" },
  { name: "Pink Dragon Tree", price: "$80.00" },
];

const TopRatedList = () => {
  return (
    <div>
      <h5>Top Rated Products</h5>
      <ul className="list-group">
        {products.map((item, index) => (
          <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
            {item.name}
            <span className="badge bg-success">{item.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TopRatedList;
