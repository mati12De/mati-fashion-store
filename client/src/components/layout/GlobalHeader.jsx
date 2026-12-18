"use client";

import Header from "@/components/layout/Header";
import { useCart } from "@/components/cart/CartProvider";
import { useWishlist } from "@/components/wishlist/WishlistProvider";

export default function GlobalHeader() {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  return <Header cartCount={cartCount} wishlistCount={wishlistCount} />;
}
