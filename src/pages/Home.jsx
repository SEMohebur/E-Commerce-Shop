import React from "react";
import { NavLink } from "react-router";
import ProductCard from "../Component/ProductCard";
import useProducts from "../Hooks/useProducts";

const Home = () => {
  const { products, loading, error } = useProducts();

  const featureProducts = products?.slice(0, 6);
  // console.log(products);
  return (
    <div className=" flex justify-center my-10 px-10">
      <div>
        <h2 className=" text-center font-bold text-xl my-10 ">
          {" "}
          Featured Products
        </h2>
        <div className=" grid grid-cols-1 md:grid-cols-3  gap-4">
          {featureProducts?.map((products, index) => {
            return <ProductCard products={products} key={index}></ProductCard>;
          })}
        </div>

        <div className=" flex justify-center">
          <NavLink
            to="/products"
            className="btn bg-indigo-600 text-white  mt-5 hover:bg-indigo-400"
          >
            See All Products...
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Home;
