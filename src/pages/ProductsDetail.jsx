import React, { useState } from "react";
import { useParams } from "react-router";
import useProducts from "../Hooks/useProducts";

const ProductsDetail = () => {
  const { id } = useParams();
  const { products, loading, error } = useProducts();

  const singleProducts = products.find((item) => item.id === parseInt(id));
  // console.log(singleProducts);

  if (loading) return <p>Loading...</p>;

  const { category, image, name, description, price } = singleProducts;

  const handleAddToWishList = () => {
    const existingList = JSON.parse(localStorage.getItem("wishlist"));
    let updateList = [];
    if (existingList) {
      const isDublicate = existingList.some(
        (item) => item.id == singleProducts.id
      );
      if (isDublicate) return alert("Allready Exist");
      updateList = [...existingList, singleProducts];
    } else {
      updateList.push(singleProducts);
    }
    localStorage.setItem("wishlist", JSON.stringify(updateList));
    // console.log(existingList);
  };

  return (
    <div className=" container mx-auto my-10 p-5 shadow-2xl rounded-2xl">
      <div className="card bg-base-100    ">
        <figure>
          <img
            className=" h-[500px] w-full object-cover"
            src={image}
            alt="Shoes"
          />
        </figure>
        <div className="card-body bg-gray-300 rounded-b-xl">
          <h2 className="card-title">{name}</h2>
          <p>Category : {category}</p>
          <p>{description}</p>
          <p>Price : ${price}</p>
          <div className="card-actions justify-end">
            <button
              onClick={() => handleAddToWishList()}
              className="btn border border-gray-700"
            >
              Add to WishList
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsDetail;
