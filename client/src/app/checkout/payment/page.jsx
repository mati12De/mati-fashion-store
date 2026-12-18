"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";

const paymentMethods = [
  {
    id: "telebirr",
    name: "Telebirr",
    description: "Pay using your Telebirr account.",
  },
  {
    id: "cbe",
    name: "CBE Birr",
    description: "Pay using CBE Birr.",
  },
  {
    id: "bank",
    name: "Bank Transfer",
    description: "Transfer payment through your bank.",
  },
  {
    id: "cash",
    name: "Cash on Delivery",
    description: "Pay when your order is delivered.",
  },
];

export default function PaymentPage() {
  const { items, subtotal } = useCart();

  const [selectedMethod, setSelectedMethod] = useState("");
  const [message, setMessage] = useState("");
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    try {
      const savedDetails = sessionStorage.getItem("mati-checkout-details-v1");

      if (savedDetails) {
        setCustomer(JSON.parse(savedDetails));
      }
    } catch (error) {
      console.error("Unable to load delivery details:", error);
    }
  }, []);

  function handlePayment() {
    if (!customer) {
      setMessage("Please complete your delivery information first.");
      return;
    }

    if (!selectedMethod) {
      setMessage("Please select a payment method.");
      return;
    }

    setMessage(
      "Your payment method is selected. Actual payment processing is not connected yet.",
    );
  }

  if (items.length === 0) {
    return (
      <main className="payment-page">
        <h1>Your bag is empty</h1>
        <Link href="/collections/all">Continue Shopping</Link>
      </main>
    );
  }

  return (
    <main className="payment-page">
      <header className="payment-heading">
        <span className="section-label">MATI CHECKOUT</span>
        <h1>Choose Your Payment</h1>
        <p>Select your preferred payment method.</p>
      </header>

      <div className="payment-layout">
        <section className="payment-method-section">
          <div className="payment-delivery-details">
            <h2>Delivery Information</h2>

            {customer ? (
              <div className="payment-customer-card">
                <p>
                  <strong>Name:</strong> {customer.fullName}
                </p>
                <p>
                  <strong>Phone:</strong> {customer.phone}
                </p>
                <p>
                  <strong>Email:</strong> {customer.email}
                </p>
                <p>
                  <strong>City:</strong> {customer.city}
                </p>
                <p>
                  <strong>Address:</strong> {customer.address}
                </p>

                <Link href="/checkout" className="payment-edit-link">
                  Edit Delivery Details
                </Link>
              </div>
            ) : (
              <div className="payment-customer-card">
                <p>Delivery information has not been provided.</p>
                <Link href="/checkout">Enter Delivery Details</Link>
              </div>
            )}
          </div>

          <h2>Payment Methods</h2>

          <div className="payment-method-list">
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                type="button"
                className={`payment-method ${
                  selectedMethod === method.id ? "selected" : ""
                }`}
                onClick={() => {
                  setSelectedMethod(method.id);
                  setMessage("");
                }}
                aria-pressed={selectedMethod === method.id}
              >
                <span className="payment-radio">
                  {selectedMethod === method.id ? "●" : "○"}
                </span>

                <span className="payment-method-info">
                  <strong>{method.name}</strong>
                  <small>{method.description}</small>
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className="checkout-button"
            onClick={handlePayment}
          >
            Confirm Payment Method
          </button>

          {message && (
            <p className="payment-message" role="status">
              {message}
            </p>
          )}

          <Link href="/checkout" className="payment-back-link">
            ← Back to Delivery Details
          </Link>
        </section>

        <aside className="payment-order-summary">
          <h2>Order Summary</h2>

          {items.map((item) => (
            <div
              className="payment-order-item"
              key={`${item.product.id}-${item.size}`}
            >
              <div>
                <strong>{item.product.name}</strong>
                <p>
                  Size: {item.size} · Qty: {item.quantity}
                </p>
              </div>

              <strong>
                ETB{" "}
                {(item.product.price * item.quantity).toLocaleString("en-US")}
              </strong>
            </div>
          ))}

          <div className="summary-total">
            <span>Total before shipping</span>
            <strong>ETB {subtotal.toLocaleString("en-US")}</strong>
          </div>

          <p>Shipping will be confirmed with your delivery details.</p>
        </aside>
      </div>
    </main>
  );
}
