import { useState } from "react";
import {STORAGE_KEY} from "../config/env.js";
import { StorageService } from "../services/storage.service.js";

export const useFavourite = () =>{
    const [favorites, setFavorites] = useState(StorageService.get(STORAGE_KEY) || []);
    const toggleFavorite = (img) => {
        setFavorites((prev) => {
           const isFavourite = prev.some((fav) => fav.id === img.id);

           const newFavourites = isFavourite ? prev.filter((fav) => fav.id !== img.id) : [...prev, img];
           StorageService.set(STORAGE_KEY, newFavourites);
           return newFavourites;
        })
    }
    const isFavorite = (imgId) => favorites.some((fav) => fav.id === imgId);
    return {favorites, toggleFavorite, isFavorite};
}