import React from "react";
import { Link } from "react-router";

const ProductCard = ({ products }) => {
  const { id, category, image, name, description, price } = products;
  // console.log(products);
  return (
    <div className="card bg-base-100  shadow-xl hover:shadow-2xl duration-300">
      <figure>
        <img
          className=" h-[250px] w-full object-cover"
          src={image}
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p>Category : {category}</p>
        <p>{description}</p>
        <p>Price : ${price}</p>
        <div className="card-actions justify-end">
          <Link to={`/products/${id}`} className="btn btn-primary">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
