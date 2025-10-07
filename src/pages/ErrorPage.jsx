import React from "react";
import { useRouteError } from "react-router";
import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";

const ErrorPage = () => {
  const error = useRouteError();
  return (
    <>
      <Navbar></Navbar>
      <div className=" container mx-auto min-h-[500px] flex justify-center items-center">
        <h1 className=" text-center text-red-400 font-bold text-4xl ">
          404
          <br /> not found <br />
          <p className="underline text-orange-400 text-sm">{error.message}</p>
        </h1>
      </div>
      <Footer></Footer>
    </>
  );
};

export default ErrorPage;
