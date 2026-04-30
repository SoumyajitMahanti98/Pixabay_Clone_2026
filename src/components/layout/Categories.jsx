import React from "react";

const Categories = ({ handleCategoryClick }) => {
  let CATEGORIES = [
    "Trending",
    "Nature",
    "Technology",
    "People",
    "Animals",
    "Architecture",
    "Travel",
    "Food",
    "Indian",
    "Russian",
  ];

  return (
    <>
      <div className="bg-black/30 backdrop-blur border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-2.5">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
            {CATEGORIES.map((cat) => {
              return (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className="px-3 md:px-4 py-1.5 rounded-md bg-zinc-800/60 text-gray-400 text-xs md:text-sm cursor-pointer whitespace-nowrap hover:text-white hover:bg-zinc-700 transition"
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Categories;
