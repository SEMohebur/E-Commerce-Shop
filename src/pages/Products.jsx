import React, { useState } from "react";
import ProductCard from "../Component/ProductCard";
import { NavLink } from "react-router";
import useProducts from "../Hooks/useProducts";

const Products = () => {
  //api data load from custom hook
  const { products } = useProducts();

  const [search, setSearch] = useState("");

  const term = search.trim().toLowerCase();

  const filterItems = term
    ? products.filter((item) => item.name.toLowerCase().includes(term))
    : products;
  // console.log(filterItems);

  return (
    <div className=" flex justify-center my-10 px-10">
      <div>
        <div className=" flex justify-between my-5">
          <h2 className=" font-bold text-xl  ">
            All Products{" "}
            <span className=" text-sm font-thin">
              ({filterItems.length}) Products Found
            </span>
          </h2>

          <label className="input">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input
              onChange={(e) => setSearch(e.target.value)}
              type="search"
              value={search}
              required
              placeholder="Search"
            />
          </label>
        </div>
        <div className=" grid grid-cols-1 md:grid-cols-3  gap-4">
          {filterItems?.map((products, index) => {
            return <ProductCard products={products} key={index}></ProductCard>;
          })}
        </div>
      </div>
    </div>
  );
};

export default Products;
