"use client";

import { useState } from "react";

export default function ProductInformation({ product }) {
  const [openSection, setOpenSection] = useState("description");

  const informationSections = [
    {
      id: "description",
      title: "Product Description",
      content: product.description,
    },
    {
      id: "materials",
      title: "Materials & Care",
      content:
        "Material composition and care instructions will be confirmed for this product.",
    },
    {
      id: "fit",
      title: "Fit & Sizing",
      content:
        "Designed for a modern fit. Please refer to the MATI size guide to find your best size.",
    },
    {
      id: "shipping",
      title: "Shipping & Returns",
      content:
        "Shipping information, delivery times, and return conditions will be provided during checkout.",
    },
  ];

  return (
    <section className="product-information">
      <div className="product-information-header">
        <span className="section-label">DETAILS</span>
        <h2>Product Information</h2>
      </div>

      <div className="information-accordion">
        {informationSections.map((section) => {
          const isOpen = openSection === section.id;

          return (
            <div className="information-item" key={section.id}>
              <button
                type="button"
                className="information-trigger"
                onClick={() => setOpenSection(isOpen ? null : section.id)}
                aria-expanded={isOpen}
                aria-controls={`information-${section.id}`}
              >
                <span>{section.title}</span>

                <span className="information-icon" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {isOpen && (
                <div
                  className="information-content"
                  id={`information-${section.id}`}
                >
                  {section.content}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
