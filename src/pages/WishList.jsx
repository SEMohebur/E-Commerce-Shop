import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  Rectangle,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
const WishList = () => {
  const [wishList, setWishList] = useState([]);
  const [sortedOrder, setSortedOrder] = useState("none");

  useEffect(() => {
    const localStorAllData = JSON.parse(localStorage.getItem("wishlist"));
    if (localStorAllData) setWishList(localStorAllData);
  }, []);
  // console.log(wishList);

  if (wishList.length < 1)
    return (
      <div className=" h-80  flex justify-center items-center text-center">
        <p className=" font-bold">No Data Available</p>
      </div>
    );
  // eta array ke sort kore function er modhe variable er moto assign kora hoyeche
  const sortedItem = () => {
    if (sortedOrder == "price-asc") {
      return [...wishList].sort((a, b) => a.price - b.price);
    } else if (sortedOrder == "price-desc") {
      return [...wishList].sort((a, b) => b.price - a.price);
    } else {
      return wishList;
    }
  };

  // remove item from localStorage
  const removeItem = (id) => {
    const AllWishData = JSON.parse(localStorage.getItem("wishlist"));
    const filteredWish = AllWishData.filter((item) => item.id !== id);
    localStorage.setItem("wishlist", JSON.stringify(filteredWish));
    // localStorage tehek delete hocche kinto ui change hocche na tai ui change korar jonno wishlist filter kore nilam
    setWishList(filteredWish);
  };

  //generate chart data
  const totalsByCategory = {};
  wishList.forEach((product) => {
    const category = product.category;

    totalsByCategory[category] =
      (totalsByCategory[category] || 0) + product.price;
  });

  const chartData = Object.keys(totalsByCategory).map((category) => ({
    category: category,
    total: totalsByCategory[category],
  }));
  console.log(chartData);

  return (
    <div className=" container mx-auto my-10">
      <div className=" flex justify-between font-bold text-xl">
        <div>
          Wishlist{" "}
          <span className=" text-sm font-thin">
            ({wishList.length}) Products Found
          </span>
        </div>
        <div>
          <select
            value={sortedOrder}
            onChange={(e) => setSortedOrder(e.target.value)}
            className="select"
          >
            <option value="none">Sorted by price</option>
            <option value="price-asc">Low-&gt;High</option>
            <option value="price-desc">High-&gt;Low</option>
          </select>
        </div>
      </div>

      <div className="my-5">
        {sortedItem().map((item, index) => {
          return (
            <div
              key={index}
              className="card card-side bg-base-100 shadow-md mb-4 "
            >
              <figure>
                <img className=" h-40" src={item.image} alt="Movie" />
              </figure>
              <div className="card-body ">
                <h2 className="card-title">{item.name}</h2>
                <p>{item.description}</p>

                <div className="card-actions justify-end flex items-center font-bold">
                  <div>${item.price}</div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="btn btn-primary"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/*chart*/}

      <div className=" space-y-3">
        <h3 className=" text-xl font-bold ">Wishlist Summery</h3>
        <div className=" bg-base-100 border rounded-2xl p-4 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="total" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default WishList;
