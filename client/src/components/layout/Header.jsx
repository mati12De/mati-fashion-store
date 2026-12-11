"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { products } from "@/data/products";

export default function Header({ cartCount }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const headerRef = useRef(null);

  function closeSearch() {
    setSearchOpen(false);
    setSearchQuery("");
  }

  // Close search when clicking outside the header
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

  // Find matching products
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

  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-inner">
        <Link href="/" className="logo">
          MATI<span>.</span>
        </Link>

        <nav className="main-nav">
          <a href="#categories">Categories</a>
          <a href="#new-arrivals">New Arrivals</a>
          <a href="#philosophy">Our Philosophy</a>
          <a href="#fitting-room">Virtual Fitting</a>
        </nav>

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

          <Link href="/cart" className="bag-button">
            Bag ({cartCount})
          </Link>
        </div>
      </div>

      {searchOpen && (
        <div className="search-panel">
          <input
            type="search"
            className="search-input"
            placeholder="Search products or categories..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                closeSearch();
              }
            }}
            autoFocus
            aria-label="Search products"
          />

          {searchQuery.trim() !== "" && (
            <div className="search-results">
              {searchResults.length > 0 ? (
                searchResults.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className="search-result"
                    onClick={closeSearch}
                  >
                    <span>{product.name}</span>
                    <span>ETB {product.price.toLocaleString("en-US")}</span>
                  </Link>
                ))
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
