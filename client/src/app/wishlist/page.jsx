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

            <Link href="/" className="wishlist-secondary-link">
              Return to Home
            </Link>
          </div>
        </section>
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
