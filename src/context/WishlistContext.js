import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { downloadPoster, deletePoster } from '../utils/posterStorage';

import { fetchMovieDetails, fetchMovieDetailsByImdbId } from '../api/moviesApi';

const WishlistContext = createContext();

const WISHLIST_STORAGE_KEY = 'movieverse-wishlist';

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load wishlist when the app starts
  useEffect(() => {
    const loadWishlist = async () => {
      try {
        const savedWishlist = await AsyncStorage.getItem(WISHLIST_STORAGE_KEY);

        if (savedWishlist !== null) {
          setWishlist(JSON.parse(savedWishlist));
        }
      } catch (error) {
        console.log('Failed to load wishlist');
      } finally {
        setIsLoaded(true);
      }
    };

    loadWishlist();
  }, []);

  // Save wishlist whenever it changes
  useEffect(() => {
    if (!isLoaded) return;

    const saveWishlist = async () => {
      try {
        await AsyncStorage.setItem(
          WISHLIST_STORAGE_KEY,
          JSON.stringify(wishlist),
        );
      } catch (error) {
        console.log('Failed to save wishlist');
      }
    };
    saveWishlist();
  }, [wishlist, isLoaded]);

  // Add movie to wishlist

  const addToWishlist = async movie => {
    const alreadyExists = wishlist.some(item => item.id === movie.id);

    if (alreadyExists) return;

    try {
      // Fetch complete movie details
      const fullMovie = String(movie.id).startsWith('tt')
        ? await fetchMovieDetailsByImdbId(movie.id)
        : await fetchMovieDetails(movie.id);

      // Download the poster for offline viewing
      const posterUrl = fullMovie.poster_url || movie.poster_url;

      const localPosterPath = posterUrl
        ? await downloadPoster(movie.id, posterUrl)
        : null;

      const savedMovie = {
        ...fullMovie,
        id: movie.id,
        localPosterPath,
      };

      setWishlist(currentWishlist => {
        if (currentWishlist.some(item => item.id === movie.id)) {
          return currentWishlist;
        }

        return [...currentWishlist, savedMovie];
      });
    } catch (error) {
      console.log('Failed to add movie to wishlist:', error);
      throw error;
    }
  };

  // Remove movie from wishlist
  const removeFromWishlist = async movieId => {
    const movie = wishlist.find(item => item.id === movieId);

    if (!movie) return;

    try {
      await deletePoster(movieId);
      setWishlist(currentWishlist =>
        currentWishlist.filter(item => item.id !== movieId),
      );
    } catch (error) {
      console.log('Failed to remove movie from wishlist:', error);
      throw error;
    }
  };

  // Check whether movie is in wishlist
  const isInWishlist = movieId => {
    return wishlist.some(item => item.id === movieId);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        isLoaded,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

// Custom hook to access wishlist
export const useWishlist = () => {
  return useContext(WishlistContext);
};
