"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function CollectionProductList({ products }) {
  // 1. Customer selections
  const [sortBy, setSortBy] = useState("featured");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // 2. Validate price inputs
  const priceError = useMemo(() => {
    const min = minPrice === "" ? null : Number(minPrice);
    const max = maxPrice === "" ? null : Number(maxPrice);

    if (min !== null && !Number.isFinite(min)) {
      return "Please enter a valid minimum price.";
    }

    if (max !== null && !Number.isFinite(max)) {
      return "Please enter a valid maximum price.";
    }

    if (min !== null && min < 0) {
      return "Minimum price cannot be negative.";
    }

    if (max !== null && max < 0) {
      return "Maximum price cannot be negative.";
    }

    if (min !== null && max !== null && min > max) {
      return "Minimum price cannot exceed maximum price.";
    }

    return "";
  }, [minPrice, maxPrice]);

  // 3. Filter products by price
  const filteredProducts = useMemo(() => {
    if (priceError) return [];

    return products.filter((product) => {
      const matchesMin = minPrice === "" || product.price >= Number(minPrice);

      const matchesMax = maxPrice === "" || product.price <= Number(maxPrice);

      return matchesMin && matchesMax;
    });
  }, [products, minPrice, maxPrice, priceError]);

  // 4. Sort filtered products
  const sortedProducts = useMemo(() => {
    const result = [...filteredProducts];

    switch (sortBy) {
      case "price-low":
        return result.sort((a, b) => a.price - b.price);

      case "price-high":
        return result.sort((a, b) => b.price - a.price);

      case "name":
        return result.sort((a, b) => a.name.localeCompare(b.name));

      default:
        return result;
    }
  }, [filteredProducts, sortBy]);

  // 5. Clear all filters
  const clearFilters = () => {
    setMinPrice("");
    setMaxPrice("");
    setSortBy("featured");
  };

  // 6. Display collection interface
  return (
    <section className="collection-products">
      {/* Price filters */}
      <div className="collection-filters">
        <div className="price-filter">
          <label htmlFor="min-price">Price range (ETB)</label>

          <div className="price-inputs">
            <input
              id="min-price"
              type="number"
              min="0"
              step="1"
              placeholder="Min price"
              value={minPrice}
              onChange={(event) => setMinPrice(event.target.value)}
              aria-invalid={Boolean(priceError)}
              aria-describedby={priceError ? "price-error" : undefined}
            />

            <span>to</span>

            <input
              id="max-price"
              type="number"
              min="0"
              step="1"
              placeholder="Max price"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
              aria-invalid={Boolean(priceError)}
              aria-describedby={priceError ? "price-error" : undefined}
            />
          </div>

          {priceError && (
            <p id="price-error" className="price-error" role="alert">
              {priceError}
            </p>
          )}
        </div>

        <button type="button" className="clear-filters" onClick={clearFilters}>
          Clear filters
        </button>
      </div>

      {/* Collection toolbar */}
      <div className="collection-toolbar">
        <p className="collection-results">
          Showing {sortedProducts.length}{" "}
          {sortedProducts.length === 1 ? "product" : "products"}
        </p>

        <div className="collection-sort">
          <label htmlFor="collection-sort">Sort by</label>

          <select
            id="collection-sort"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </div>

      {/* Product results */}
      {priceError ? (
        <div className="collection-no-results">
          <h3>Invalid price range</h3>
          <p>Please correct your price filters.</p>
        </div>
      ) : sortedProducts.length > 0 ? (
        <div className="product-grid">
          {sortedProducts.map((product) => {
            const imageSrc = product.images?.[0] || product.image;

            return (
              <article className="product-card" key={product.id}>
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
                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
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
                      ETB {product.price?.toLocaleString("en-US") ?? "—"}
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="collection-no-results">
          <h3>No products found</h3>
          <p>Try changing your price range.</p>
        </div>
      )}
    </section>
  );
}
