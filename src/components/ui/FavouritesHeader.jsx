import React from "react";
import EmptyState from "../ui/EmptyState.jsx";

const FavouritesHeader = ({ count, onBack }) => {
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">
          My Favourites ({count})
        </h2>
        <button
          onClick={onBack}
          className="text-gray-400 hover:text-white transition text-sm cursor-pointer"
        >
          Back to Search
        </button>
      </div>

      {/* ✅ Fixed - use count instead of favorites.length */}
      {count === 0 && (
        <EmptyState
          title="No favorites yet"
          subtitle="Start adding images to your favorites"
        />
      )}
    </>
  );
};

export default FavouritesHeader;
