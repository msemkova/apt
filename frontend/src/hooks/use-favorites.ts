'use client';

import { useState, useEffect, useCallback } from 'react';

const FAVORITES_STORAGE_KEY = 'apartment_favorites';

interface UseFavoritesReturn {
  favorites: string[];
  isFavorited: (apartmentId: string) => boolean;
  toggleFavorite: (apartmentId: string) => void;
  addToFavorites: (apartmentId: string) => void;
  removeFromFavorites: (apartmentId: string) => void;
  clearFavorites: () => void;
  favoritesCount: number;
}

export function useFavorites(): UseFavoritesReturn {
  const [favorites, setFavorites] = useState<string[]>([]);

  // Load favorites from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (stored) {
        const parsedFavorites = JSON.parse(stored);
        if (Array.isArray(parsedFavorites)) {
          setFavorites(parsedFavorites);
        }
      }
    } catch (error) {
      console.error('Failed to load favorites from localStorage:', error);
    }
  }, []);

  // Save favorites to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.error('Failed to save favorites to localStorage:', error);
    }
  }, [favorites]);

  const isFavorited = useCallback((apartmentId: string): boolean => {
    return favorites.includes(apartmentId);
  }, [favorites]);

  const addToFavorites = useCallback((apartmentId: string) => {
    setFavorites(prev => {
      if (prev.includes(apartmentId)) {
        return prev; // Already in favorites
      }
      return [...prev, apartmentId];
    });
  }, []);

  const removeFromFavorites = useCallback((apartmentId: string) => {
    setFavorites(prev => prev.filter(id => id !== apartmentId));
  }, []);

  const toggleFavorite = useCallback((apartmentId: string) => {
    setFavorites(prev => {
      if (prev.includes(apartmentId)) {
        return prev.filter(id => id !== apartmentId);
      } else {
        return [...prev, apartmentId];
      }
    });
  }, []);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
  }, []);

  return {
    favorites,
    isFavorited,
    toggleFavorite,
    addToFavorites,
    removeFromFavorites,
    clearFavorites,
    favoritesCount: favorites.length,
  };
}
