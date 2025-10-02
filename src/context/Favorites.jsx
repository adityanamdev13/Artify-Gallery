import React, { createContext, useContext, useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';

const FavoritesContext = createContext();

export const useFavorites = () => useContext(FavoritesContext);

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem('favorites')) || [];
    setFavorites(storedFavorites);
  }, []);


  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (photo) => {
    const isAlreadyAdded = favorites.some((favPhoto) => favPhoto.id === photo.id);
    
    if (!isAlreadyAdded) {
      setFavorites([...favorites, photo]);
      toast.success('Added to favorites!');
    } else {
      toast.warn('This photo is already in favorites.');
    }
  };

  const removeFromFavorites = (photoId) => {
    const updatedFavorites = favorites.filter((favPhoto) => favPhoto.id !== photoId);
    setFavorites(updatedFavorites);
    toast.success('Removed from favorites!');
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addToFavorites, removeFromFavorites }}>
      {children}
    </FavoritesContext.Provider>
  );
};
