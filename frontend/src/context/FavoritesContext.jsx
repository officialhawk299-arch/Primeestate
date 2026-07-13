import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import api from "../services/api";
import { isLoggedIn } from "../utils/auth";

const FavoritesContext = createContext(null);

/**
 * Wraps the app once (see App.jsx) and fetches the logged-in user's
 * favorite property IDs a single time. Previously every rendered
 * PropertyCard called `GET /favorites` independently to check whether
 * *itself* was favorited — on a 20-card grid that's 20 identical
 * requests for the same list. Components now call useFavorites() and
 * read/update a shared set of IDs instead.
 */
export function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(() => new Set());
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!isLoggedIn()) {
      setFavoriteIds(new Set());
      setLoading(false);
      return;
    }

    try {
      const res = await api.get("/favorites");
      setFavoriteIds(new Set(res.data.map((item) => item.property?._id).filter(Boolean)));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const isFavorite = useCallback(
    (propertyId) => favoriteIds.has(propertyId),
    [favoriteIds]
  );

  const addFavorite = useCallback(async (propertyId) => {
    await api.post(`/favorites/${propertyId}`);
    setFavoriteIds((prev) => new Set(prev).add(propertyId));
  }, []);

  const removeFavorite = useCallback(async (propertyId) => {
    await api.delete(`/favorites/${propertyId}`);
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      next.delete(propertyId);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ loading, isFavorite, addFavorite, removeFavorite, refresh }),
    [loading, isFavorite, addFavorite, removeFavorite, refresh]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return ctx;
}