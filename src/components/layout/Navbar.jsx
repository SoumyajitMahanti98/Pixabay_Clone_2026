import React, { useState } from "react";
import { FaCamera } from "react-icons/fa";
import { IoSearchSharp } from "react-icons/io5";
import { BsBagHeartFill } from "react-icons/bs";

const Navbar = ({
  query,
  setQuery,
  SiOpensearch,
  favorites,
  showFavorites,
  setShowFavorites,
}) => {
  const [showSearch, setShowSearch] = useState(false);

  return (
    <nav className="bg-zinc-800 text-white border-b border-zinc-600 sticky top-0 z-40 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Main Row */}
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <FaCamera className="text-violet-400" size={20} />
            <span className="text-lg md:text-xl font-bold">𝑷𝒊𝒙𝒂𝒃𝒂𝒚</span>
          </div>

          {/* Search - hidden on mobile, visible on md+ */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <IoSearchSharp
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                size={18}
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && SiOpensearch(query)}
                placeholder="Search images...."
                className="w-full bg-zinc-800/80 text-white px-10 py-2 rounded-lg border border-zinc-700/50"
              />
              <button
                className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-linear-to-r from-violet-600 to-purple-600 text-white px-4 py-1 rounded-md cursor-pointer"
                onClick={() => SiOpensearch(query)}
              >
                𝗚𝗼
              </button>
            </div>
          </div>

          {/* Right side buttons */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Mobile search icon */}
            <button
              className="md:hidden p-2 text-gray-400 hover:text-white transition"
              onClick={() => setShowSearch(!showSearch)}
            >
              <IoSearchSharp size={22} />
            </button>

            {/* Favorites button */}
            <button
              onClick={() => setShowFavorites(!showFavorites)}
              className="relative bg-gradient-to-r from-violet-600 to-purple-600 text-white px-3 md:px-5 py-2 rounded-lg cursor-pointer flex items-center gap-1.5"
            >
              <BsBagHeartFill size={18} />
              <span className="hidden sm:inline text-sm font-medium">
                𝒇𝒂𝒗𝒐𝒓𝒊𝒕𝒆𝒔
              </span>
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar - shows on toggle */}
        {showSearch && (
          <div className="md:hidden pb-3">
            <div className="relative w-full">
              <IoSearchSharp
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                size={18}
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    SiOpensearch(query);
                    setShowSearch(false);
                  }
                }}
                placeholder="Search images...."
                autoFocus
                className="w-full bg-zinc-700 text-white px-10 py-2 rounded-lg border border-zinc-600"
              />
              <button
                className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-linear-to-r from-violet-600 to-purple-600 text-white px-4 py-1 rounded-md cursor-pointer"
                onClick={() => {
                  SiOpensearch(query);
                  setShowSearch(false);
                }}
              >
                𝗚𝗼
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
