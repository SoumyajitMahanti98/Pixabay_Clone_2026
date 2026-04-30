import React, { useEffect, useState } from "react";
import Navbar from "./components/layout/Navbar.jsx";
import Categories from "./components/layout/Categories.jsx";
import ImageGrid from "./components/images/ImageGrid.jsx";
import LoadingSpinner from "./components/ui/LoadingSpinner.jsx";
import ErrorMessage from "./components/ui/ErrorMessage.jsx";
import { useFavourite } from "./hooks/useFavourite.js";
import { useInfiniteScroll } from "./hooks/useInfiniteScroll.js";
import useImageFetch from "./hooks/useImageFetch.js";
import FavouritesHeader from "./components/ui/FavouritesHeader.jsx";

const App = () => {
  const [query, setQuery] = useState("london");
  const [page, setPage] = useState(1);
  const [showFavorites, setShowFavorites] = useState(false);
  const { favorites, toggleFavorite, isFavorite } = useFavourite();

  const {
    images,
    loading,
    loadingMore,
    error,
    hasMore,
    fetchImages,
    resetImages,
  } = useImageFetch();

  // Initial load
  useEffect(() => {
    fetchImages("london", 1, false);
  }, []);

  // Load more on page change
  useEffect(() => {
    if (page > 1) {
      fetchImages(query, page, true);
    }
  }, [page]);

  // Infinite scroll
  useInfiniteScroll(() => {
    if (!loadingMore && hasMore && !loading) {
      setPage((prevPage) => prevPage + 1);
    }
  }, [loadingMore, hasMore, loading]);

  // Search handler
  const handleSearch = () => {
    if (query.trim()) {
      setPage(1);
      resetImages();
      fetchImages(query, 1, false);
      setShowFavorites(false);
    }
  };

  // Category click handler
  const handleCategoryClick = (cat) => {
    const searchTerm = cat === "Trending" ? "nature" : cat;
    setQuery(searchTerm);
    setPage(1);
    resetImages();
    setShowFavorites(false);
    fetchImages(searchTerm, 1, false);
  };

  const displayImages = showFavorites ? favorites : images;

  return (
    <div className="min-h-screen bg-zinc-900">
      <Navbar
        query={query}
        setQuery={setQuery}
        SiOpensearch={handleSearch}
        favorites={favorites}
        showFavorites={showFavorites}
        setShowFavorites={setShowFavorites}
      />
      <Categories handleCategoryClick={handleCategoryClick} />
      <main className="max-w-6xl mx-auto px-8 py-8">
        {/* ✅ Fixed - added !showFavorites */}
        {loading && images.length === 0 && !showFavorites ? (
          <LoadingSpinner />
        ) : (
          <>
            {showFavorites && (
              <FavouritesHeader
                count={favorites.length}
                onBack={() => setShowFavorites(false)}
                favorites={favorites}
              />
            )}

            <ImageGrid
              images={displayImages}
              onToggleFavorite={toggleFavorite}
              isFavorite={isFavorite}
            />

            {loadingMore && <LoadingSpinner text="Loading more..." />}

            {!hasMore && !loading && !showFavorites && (
              <p className="text-center text-gray-500 text-sm mt-6">
                No more images
              </p>
            )}
          </>
        )}

        {error && <ErrorMessage message={error} />}
      </main>
    </div>
  );
};
export default App;
