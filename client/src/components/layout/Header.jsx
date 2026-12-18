"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";

export default function Header({ cartCount = 0, wishlistCount = 0 }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const headerRef = useRef(null);

  function closeSearch() {
    setSearchOpen(false);
    setSearchQuery("");
    setSelectedIndex(-1);
  }

  // Highlight matching search text
  function highlightMatch(text, query) {
    const index = text.toLowerCase().indexOf(query.toLowerCase());

    if (index === -1 || !query.trim()) return text;

    return (
      <>
        {text.slice(0, index)}
        <mark className="search-highlight">
          {text.slice(index, index + query.length)}
        </mark>
        {text.slice(index + query.length)}
      </>
    );
  }

  // Search products by name or category
  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return [];

    return products
      .filter((product) => {
        return (
          product.name.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query)
        );
      })
      .slice(0, 5);
  }, [searchQuery]);

  // Keyboard navigation
  function handleSearchKeyDown(event) {
    if (event.key === "Escape") {
      closeSearch();
      return;
    }

    if (searchResults.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();

      setSelectedIndex((current) =>
        current >= searchResults.length - 1 ? 0 : current + 1,
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      setSelectedIndex((current) =>
        current <= 0 ? searchResults.length - 1 : current - 1,
      );
    }

    if (event.key === "Enter" && selectedIndex >= 0) {
      event.preventDefault();

      const selectedProduct = searchResults[selectedIndex];

      if (selectedProduct) {
        window.location.href = `/products/${selectedProduct.slug}`;
      }
    }
  }

  // Close search when clicking outside
  useEffect(() => {
    function handleOutsideClick(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        closeSearch();
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-inner">
        {/* MATI LOGO */}
        <Link href="/" className="logo">
          MATI<span>.</span>
        </Link>

        {/* MAIN NAVIGATION */}
        <nav className="main-nav">
          <Link href="/#categories">Categories</Link>
          <Link href="/#new-arrivals">New Arrivals</Link>
          <Link href="/#philosophy">Our Philosophy</Link>
          <Link href="/#fitting-room">Virtual Fitting</Link>
        </nav>

        {/* HEADER ACTIONS */}
        <div className="header-actions">
          <button
            className="search-button"
            type="button"
            onClick={() => {
              if (searchOpen) {
                closeSearch();
              } else {
                setSearchOpen(true);
              }
            }}
            aria-expanded={searchOpen}
            aria-label="Toggle product search"
          >
            {searchOpen ? "Close" : "Search"}
          </button>

          <Link href="/wishlist" className="wishlist-header-link">
            Wishlist ({wishlistCount})
          </Link>

          <Link href="/cart" className="bag-button">
            Bag ({cartCount})
          </Link>
        </div>
      </div>

      {/* SEARCH PANEL */}
      {searchOpen && (
        <div className="search-panel">
          <div className="search-input-wrapper">
            <input
              type="search"
              className="search-input"
              placeholder="Search products or categories..."
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setSelectedIndex(-1);
              }}
              onKeyDown={handleSearchKeyDown}
              autoFocus
              aria-label="Search products"
            />

            {searchQuery && (
              <button
                type="button"
                className="search-clear"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedIndex(-1);
                }}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          {searchQuery.trim() !== "" && (
            <div className="search-results">
              {searchResults.length > 0 ? (
                searchResults.map((product, index) => {
                  const imageSrc = product.images?.[0] || product.image;

                  return (
                    <Link
                      key={product.id}
                      href={`/products/${product.slug}`}
                      className={`search-result ${
                        selectedIndex === index ? "search-result-active" : ""
                      }`}
                      onClick={closeSearch}
                    >
                      <div className="search-result-image">
                        {imageSrc && (
                          <Image
                            src={imageSrc}
                            alt={product.name}
                            fill
                            sizes="64px"
                            unoptimized
                            style={{ objectFit: "cover" }}
                          />
                        )}
                      </div>

                      <div className="search-result-info">
                        <span className="search-result-name">
                          {highlightMatch(product.name, searchQuery.trim())}
                        </span>

                        <span className="search-result-category">
                          {product.category}
                        </span>
                      </div>

                      <span className="search-result-price">
                        ETB {product.price.toLocaleString("en-US")}
                      </span>
                    </Link>
                  );
                })
              ) : (
                <p className="search-empty">
                  No products found. Try another search.
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
}
