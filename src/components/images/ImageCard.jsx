import React, { useState } from "react";
import { FaHandHoldingHeart } from "react-icons/fa6";
import { FaEye } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { downloadImage } from "../../utils/downloadImage.js";

const ImageCard = ({ img, onToggleFavorite, isFavourite }) => {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = (e) => {
    e.stopPropagation();
    downloadImage(img.largeImageURL, `pixabay-${img.id}`, setDownloading);
  };

  return (
    <>
      <div className="group relative break-inside-avoid mb-5 cursor-pointer">
        <div className="relative overflow-hidden rounded-lg bg-zinc-800">
          <img
            src={img.webformatURL}
            loading="lazy"
            className="w-full h-auto group-hover:scale-110 transition-transform duration-500 ease-out"
            onError={(e) => {
              e.target.src = img.previewURL;
            }}
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-linear-to-br from-violet-600 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                    {img.user.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-white text-sm font-medium">
                    {img.user}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-white text-xs">
                  <span className="flex items-center gap-1">
                    <FaHandHoldingHeart
                      size={16}
                      fill="currentColor"
                      className="text-red-400"
                    />
                    {img.likes}
                  </span>

                  <span className="flex items-center gap-1">
                    <FaEye size={14} className="text-blue-400" /> {img.views}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Download Button */}
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="absolute top-2 right-2 bg-black/60 backdrop-blur text-white p-2 rounded-md opacity-0 group-hover:opacity-100 transition hover:bg-black/50 cursor-pointer disabled:opacity-50"
          >
            {downloading ? (
              <AiOutlineLoading3Quarters size={17} className="animate-spin" />
            ) : (
              <MdOutlineFileDownload size={17} />
            )}
          </button>

          {/* Favorite Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(img);
            }}
            className="absolute top-2 left-2 bg-black/50 backdrop-blur text-white p-2 rounded-md hover:bg-black/30 transition opacity-0 group-hover:opacity-100 cursor-pointer"
          >
            <FaRegHeart
              size={17}
              className={isFavourite ? "text-red-500" : "text-white"}
            />
          </button>
        </div>
      </div>
    </>
  );
};

export default ImageCard;
