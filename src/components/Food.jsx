import { useState } from "react";
import { data } from "../data/data.js";
import FoodItem from "./FoodItem.jsx";

function Food() {
  const [foods, setFoods] = useState(data);

  // Filter Type/Burger/Pizza/etc
  const filterType = (category) => {
    setFoods(
      data.filter((item) => {
        return item.category === category;
      }),
    );
  };

  // Filter by Price
  const filterPrice = (price) => {
    setFoods(
      data.filter((item) => {
        return item.price === price;
      }),
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 ">
      <h1 className="text-orange-500 font-bold text-3xl text-center">
        Top Rated Menu Items
      </h1>

      {/* Filter Row */}
      <div className="flex flex-col lg:flex-row justify-between mt-4 gap-4">
        {/* Filter Typed */}
        <div>
          <p className="font-bold text-gray-700">Filter Typed</p>
          <div className="flex justify-between flex-wrap mt-2 ">
            <button
              onClick={() => setFoods(data)}
              className="lg:m-1 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white"
            >
              All
            </button>
            <button
              onClick={() => filterType("burger")}
              className="lg:m-1 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white"
            >
              Burgers
            </button>
            <button
              onClick={() => filterType("noodle")}
              className="lg:m-1 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white"
            >
              Noodles
            </button>
            <button
              onClick={() => filterType("pizza")}
              className="lg:m-1 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white"
            >
              Pizzas
            </button>
            <button
              onClick={() => filterType("chicken")}
              className="lg:m-1 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white"
            >
              Chickens
            </button>
          </div>
        </div>

        {/* Filter Price */}
        <div className="">
          <p className="font-bold text-gray-700">Filter Price</p>
          <div className="flex justify-between max-w-95 w-full mt-2 ">
            <button
              onClick={() => filterPrice("$")}
              className="lg:m-1 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white"
            >
              $
            </button>
            <button
              onClick={() => filterPrice("$$")}
              className="lg:m-1 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white"
            >
              $$
            </button>
            <button
              onClick={() => filterPrice("$$$")}
              className="lg:m-1 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white"
            >
              $$$
            </button>
            <button
              onClick={() => filterPrice("$$$$")}
              className="lg:m-1 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white"
            >
              $$$$
            </button>
          </div>
        </div>
      </div>

      {/* Display Foods */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pt-4">
        {foods.map((item, index) => (
          <FoodItem key={index} {...item} />
        ))}
      </div>
    </div>
  );
}

export default Food;
