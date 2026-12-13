"use client";

import Image from "next/image";
import Link from "next/link";
import { useWishlist } from "@/components/wishlist/WishlistProvider";

export default function WishlistPage() {
  const { items, removeFromWishlist, hasHydrated } = useWishlist();

  if (!hasHydrated) {
    return (
      <main className="wishlist-page">
        <p className="wishlist-loading">Loading your wishlist...</p>
      </main>
    );
  }

  return (
    <main className="wishlist-page">
      {/* Return Home button */}
      {/* Return Home button */}
      <Link href="/" className="wishlist-back-button">
        ← Return Home
      </Link>

      <div className="wishlist-header">
        <p className="wishlist-eyebrow">YOUR COLLECTION</p>
        <h1>My Wishlist</h1>
        <p>Your favorite pieces, saved in one place.</p>
        <span>{items.length} saved items</span>
      </div>

      {items.length === 0 ? (
        <div className="wishlist-empty">
          <h2>Your wishlist is empty</h2>
          <p>Save the pieces you love and find them here later.</p>

          <Link href="/collections/all" className="wishlist-shop-button">
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="product-grid wishlist-grid">
          {items.map((product) => {
            const imageSrc = product.images?.[0] || product.image;

            return (
              <article className="product-card wishlist-card" key={product.id}>
                <Link
                  href={`/products/${product.slug}`}
                  className="collection-product-link"
                >
                  <div className="product-image">
                    {imageSrc && (
                      <Image
                        src={imageSrc}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        style={{ objectFit: "cover" }}
                        unoptimized
                      />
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
