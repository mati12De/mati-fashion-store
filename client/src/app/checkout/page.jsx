"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart/CartProvider";

export default function CheckoutPage() {
  const { items, subtotal } = useCart();
  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    city: "",
    address: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};

    if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Please enter your full name.";
    }

    const cleanPhone = formData.phone.replace(/[\s-]/g, "");

    if (!/^(?:\+251|0)(?:9|7)\d{8}$/.test(cleanPhone)) {
      newErrors.phone = "Enter a valid Ethiopian phone number.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (formData.city.trim().length < 2) {
      newErrors.city = "Please enter your city.";
    }

    if (formData.address.trim().length < 5) {
      newErrors.address = "Please enter your complete delivery address.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setIsSubmitting(true);

      sessionStorage.setItem(
        "mati-checkout-details-v1",
        JSON.stringify({
          ...formData,
          fullName: formData.fullName.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          city: formData.city.trim(),
          address: formData.address.trim(),
        }),
      );

      router.push("/checkout/payment");
    } catch (error) {
      console.error("Unable to save checkout details:", error);
      setIsSubmitting(false);
      setErrors({
        address: "Unable to continue. Please try again.",
      });
    }
  }

  if (items.length === 0) {
    return (
      <main className="checkout-page">
        <div className="checkout-empty">
          <h1>Your bag is empty</h1>
          <p>Add some MATI pieces before continuing to checkout.</p>
          <Link href="/collections/outerwear">Continue Shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <header className="checkout-heading">
        <span className="section-label">MATI CHECKOUT</span>
        <h1>Complete Your Order</h1>
        <p>Enter your details to arrange your delivery.</p>
      </header>

      <div className="checkout-layout">
        <section className="checkout-form-section">
          <h2>Customer Information</h2>

          <form className="checkout-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              autoComplete="name"
              required
            />
            {errors.fullName && (
              <p className="checkout-error">{errors.fullName}</p>
            )}

            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+251 9XX XXX XXX"
              value={formData.phone}
              onChange={handleChange}
              autoComplete="tel"
              required
            />
            {errors.phone && <p className="checkout-error">{errors.phone}</p>}

            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
            {errors.email && <p className="checkout-error">{errors.email}</p>}

            <h2>Delivery Information</h2>

            <label htmlFor="city">City</label>
            <input
              id="city"
              name="city"
              type="text"
              placeholder="e.g. Addis Ababa"
              value={formData.city}
              onChange={handleChange}
              autoComplete="address-level2"
              required
            />
            {errors.city && <p className="checkout-error">{errors.city}</p>}

            <label htmlFor="address">Delivery Address</label>
            <textarea
              id="address"
              name="address"
              placeholder="Enter your area, street and delivery details"
              rows="4"
              value={formData.address}
              onChange={handleChange}
              autoComplete="street-address"
              required
            />
            {errors.address && (
              <p className="checkout-error">{errors.address}</p>
            )}

            <button
              type="submit"
              className="checkout-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Continuing..." : "Continue to Payment"}
            </button>
          </form>
        </section>

        <aside className="checkout-order-summary">
          <h2>Your Order</h2>

          {items.map((item) => (
            <div
              className="checkout-order-item"
              key={`${item.product.id}-${item.size}`}
            >
              <div>
                <strong>{item.product.name}</strong>
                <p>
                  Size: {item.size} · Quantity: {item.quantity}
                </p>
              </div>

              <strong>
                ETB{" "}
                {(item.product.price * item.quantity).toLocaleString("en-US")}
              </strong>
            </div>
          ))}

          <div className="summary-total">
            <span>Subtotal</span>
            <strong>ETB {subtotal.toLocaleString("en-US")}</strong>
          </div>

          <p>
            Shipping will be calculated after delivery details are confirmed.
          </p>
        </aside>
      </div>
    </main>
  );
}
