"use client";

import { useWishlist } from "@/components/wishlist/WishlistProvider";

const sizes = ["S", "M", "L", "XL"];

export default function ProductCard({
  product,
  isActive,
  selectedSize,
  isAdded,
  onToggle,
  onSizeSelect,
  onAddToBag,
}) {
  const { toggleWishlist, isInWishlist } = useWishlist();

  const productImage = product.images?.[0] || product.image;
  const isFavorite = isInWishlist(product.id);

  function handleWishlistClick() {
    toggleWishlist(product);
  }

  return (
    <article className="product-card">
      <div className="product-image">
        {productImage ? (
          <img src={productImage} alt={product.name} />
        ) : (
          <div className="product-image-placeholder">Image coming soon</div>
        )}

        {product.tag && <span className="product-tag">{product.tag}</span>}

        {/* Wishlist Heart Button */}
        <button
          className={`wishlist-heart ${isFavorite ? "is-favorite" : ""}`}
          type="button"
          onClick={handleWishlistClick}
          aria-label={
            isFavorite
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={isFavorite}
        >
          {isFavorite ? "♥" : "♡"}
        </button>

        {/* Quick Add Button */}
        <button
          className="quick-add-button"
          type="button"
          onClick={onToggle}
          aria-expanded={isActive}
        >
          {isActive ? "Close −" : "Quick Add +"}
        </button>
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

      {isActive && (
        <div className="size-selector">
          <p>Select your size</p>

          <div className="size-options">
            {sizes.map((size) => (
              <button
                key={size}
                type="button"
                className={`size-option ${
                  selectedSize === size ? "selected" : ""
                }`}
                onClick={() => onSizeSelect(size)}
              >
                {size}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="add-to-bag-button"
            onClick={onAddToBag}
            disabled={!selectedSize}
          >
            Add to Bag
          </button>

          {!selectedSize && (
            <p className="size-message">Please select a size first.</p>
          )}
        </div>
      )}

      {isAdded && (
        <p className="added-message" role="status">
          Successfully added to your bag.
        </p>
      )}
    </article>
  );
}
