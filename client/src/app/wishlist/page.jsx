"use client";

import { useState } from "react";

import Link from "next/link";
import { useWishlist } from "@/components/wishlist/WishlistProvider";
import { useCart } from "@/components/cart/CartProvider";

const sizes = ["S", "M", "L", "XL"];

export default function WishlistPage() {
  const { items, removeFromWishlist, hasHydrated } = useWishlist();
  const { addToCart } = useCart();

  const [selectedSizes, setSelectedSizes] = useState({});
  const [addedProducts, setAddedProducts] = useState({});

  function handleSizeSelect(productId, size) {
    setSelectedSizes((previous) => ({
      ...previous,
      [productId]: size,
    }));

    setAddedProducts((previous) => ({
      ...previous,
      [productId]: false,
    }));
  }

  function handleAddToBag(product) {
    const selectedSize = selectedSizes[product.id];

    if (!selectedSize) return;

    addToCart(product, selectedSize);

    setAddedProducts((previous) => ({
      ...previous,
      [product.id]: true,
    }));
  }

  if (!hasHydrated) {
    return (
      <main className="wishlist-page">
        <p className="wishlist-loading">Loading your wishlist...</p>
      </main>
    );
  }

  return (
    <main className="wishlist-page">
      <div className="wishlist-header">
        <p className="wishlist-eyebrow">YOUR COLLECTION</p>
        <h1>My Wishlist</h1>
        <p>Your favorite pieces, saved in one place.</p>
        <span>{items.length} saved items</span>
      </div>

      {items.length === 0 ? (
        <section className="wishlist-empty">
          <div className="wishlist-empty-icon">♡</div>

          <span className="wishlist-eyebrow">YOUR NEXT FAVORITE PIECE</span>

          <h2>Nothing saved. Yet.</h2>

          <p>
            Great style starts with the pieces you love. Explore MATI and save
            your favorites here.
          </p>

          <div className="wishlist-empty-actions">
            <Link href="/collections/all" className="wishlist-discover-button">
              Discover the Collection →
            </Link>
          </div>
        </section>
      ) : (
        <div className="product-grid wishlist-grid">
          {items.map((product) => {
            const imageSrc = product.images?.[0] || product.image;
            const selectedSize = selectedSizes[product.id];

            return (
              <article className="product-card wishlist-card" key={product.id}>
                <Link
                  href={`/products/${product.slug}`}
                  className="collection-product-link"
                >
                  <div className="product-image">
                    {imageSrc ? (
                      <img src={imageSrc} alt={product.name} />
                    ) : (
                      <div className="product-image-placeholder">
                        Image coming soon
                      </div>
                    )}

                    {product.tag && (
                      <span className="product-tag">{product.tag}</span>
                    )}
                  </div>
                  <div className="product-info">
                    <div>
                      <p className="product-category">{product.category}</p>
                      <h3>{product.name}</h3>
                    </div>

                    <span className="product-price">
                      ETB {product.price.toLocaleString("en-US")}
                    </span>
                  </div>
                </Link>

                <div className="wishlist-size-section">
                  <p className="wishlist-size-label">Select your size</p>

                  <div className="wishlist-size-options">
                    {sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        className={`wishlist-size-option ${
                          selectedSize === size ? "selected" : ""
                        }`}
                        onClick={() => handleSizeSelect(product.id, size)}
                        aria-pressed={selectedSize === size}
                      >
                        {size}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="wishlist-add-button"
                    onClick={() => handleAddToBag(product)}
                    disabled={!selectedSize}
                  >
                    {addedProducts[product.id]
                      ? "Added to Bag ✓"
                      : "Add to Bag"}
                  </button>

                  {!selectedSize && (
                    <p className="wishlist-size-message">
                      Please select a size first.
                    </p>
                  )}

                  {addedProducts[product.id] && (
                    <p className="wishlist-success-message" role="status">
                      Successfully added to your shopping bag.
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  className="wishlist-remove-button"
                  onClick={() => removeFromWishlist(product.id)}
                >
                  Remove from Wishlist
                </button>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
