// EmptyState.jsx
import React from "react";
import { BsBookmarkHeart } from "react-icons/bs";

const EmptyState = ({
  title = "No favorites yet",
  subtitle = "Start adding images to your favorites",
}) => {
  return (
    <div className="flex flex-col items-center justify-center h-64 gap-3">
      <BsBookmarkHeart size={48} className="text-gray-600" />
      <h3 className="text-white text-lg font-medium">{title}</h3>
      <p className="text-gray-500 text-sm">{subtitle}</p>
    </div>
  );
};
export default EmptyState;
