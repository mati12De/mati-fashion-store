"use client";

import { createContext, useContext, useEffect, useReducer } from "react";

const WishlistContext = createContext(null);

const STORAGE_KEY = "mati-wishlist-v1";

const initialState = {
  items: [],
  hasHydrated: false,
};

function wishlistReducer(state, action) {
  switch (action.type) {
    case "HYDRATE":
      return {
        ...state,
        items: action.payload,
        hasHydrated: true,
      };

    case "ADD_ITEM": {
      const product = action.payload;

      const alreadyExists = state.items.some((item) => item.id === product.id);

      if (alreadyExists) return state;

      return {
        ...state,
        items: [...state.items, product],
      };
    }

    case "REMOVE_ITEM": {
      const productId = action.payload;

      return {
        ...state,
        items: state.items.filter((item) => item.id !== productId),
      };
    }

    case "TOGGLE_ITEM": {
      const product = action.payload;

      const alreadyExists = state.items.some((item) => item.id === product.id);

      return {
        ...state,
        items: alreadyExists
          ? state.items.filter((item) => item.id !== product.id)
          : [...state.items, product],
      };
    }

    default:
      return state;
  }
}

export function WishlistProvider({ children }) {
  const [state, dispatch] = useReducer(wishlistReducer, initialState);

  // Restore wishlist from localStorage
  useEffect(() => {
    try {
      const savedWishlist = localStorage.getItem(STORAGE_KEY);

      if (!savedWishlist) {
        dispatch({
          type: "HYDRATE",
          payload: [],
        });
        return;
      }

      const parsedWishlist = JSON.parse(savedWishlist);

      const validItems = Array.isArray(parsedWishlist)
        ? parsedWishlist.filter(
            (item) =>
              item &&
              item.id != null &&
              typeof item.name === "string" &&
              typeof item.slug === "string" &&
              typeof item.price === "number",
          )
        : [];

      dispatch({
        type: "HYDRATE",
        payload: validItems,
      });
    } catch (error) {
      console.error("Unable to restore MATI wishlist:", error);

      dispatch({
        type: "HYDRATE",
        payload: [],
      });
    }
  }, []);

  // Save wishlist after initial hydration
  useEffect(() => {
    if (!state.hasHydrated) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch (error) {
      console.error("Unable to save MATI wishlist:", error);
    }
  }, [state.items, state.hasHydrated]);

  // Add product
  function addToWishlist(product) {
    dispatch({
      type: "ADD_ITEM",
      payload: product,
    });
  }

  // Remove product
  function removeFromWishlist(productId) {
    dispatch({
      type: "REMOVE_ITEM",
      payload: productId,
    });
  }

  // Add or remove product
  function toggleWishlist(product) {
    dispatch({
      type: "TOGGLE_ITEM",
      payload: product,
    });
  }

  // Check whether product is saved
  function isInWishlist(productId) {
    return state.items.some((item) => item.id === productId);
  }

  const wishlistCount = state.items.length;

  return (
    <WishlistContext.Provider
      value={{
        items: state.items,
        wishlistCount,
        hasHydrated: state.hasHydrated,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error("useWishlist must be used inside a WishlistProvider");
  }

  return context;
}
