import React from "react";
import { Link } from "react-router";

const Product = ({ product}) => {
   
  const { _id,title,price_min, price_max, image } = product;
  
  return (
    <div>
      <div className="card bg-base-100  shadow-sm">
        <figure>
          <img
            src={image}
            alt="Shoes"
          />
        </figure>
        <div className="p-3 space-y-2">
          <h2 className="card-title">{title}</h2>
          <p>
           price: ${price_max} - {price_min}
          </p>
          <div className="card-actions justify-end">
            <Link to={`/viewdetails/${_id}`} className="btn btn-primary w-full">view Details</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
