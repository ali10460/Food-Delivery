import React from "react";
import { categories } from "../data/data.js";
import CategoryItem from "./CategroyItem.jsx";

const Category = () => {
  return (
    <div className="max-w-6xl m-auto px-4 py-12">
      <h1 className="text-orange-500 font-bold text-4xl text-center">
        Top Rated Menu Item
      </h1>
      {/* Categories */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6">
        {categories.map((item, index) => (
          <CategoryItem key={index} {...item} />
        ))}
      </div>
    </div>
  );
};

export default Category;
