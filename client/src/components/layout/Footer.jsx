import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="/" className="logo">
            MATI<span>.</span>
          </Link>

          <p>
            Modern essentials. Thoughtful design.
            <br />A better way to shop.
          </p>
        </div>

        <div className="footer-column">
          <h3>Explore</h3>
          <Link href="/#categories">Categories</Link>
          <Link href="/#new-arrivals">New Arrivals</Link>
          <Link href="/#fitting-room">Virtual Fitting</Link>
        </div>

        <div className="footer-column">
          <h3>About MATI</h3>
          <Link href="/#philosophy">Our Philosophy</Link>
          <a href="mailto:hello@mati.com">Our Story</a>
          <a href="mailto:hello@mati.com">Contact</a>
        </div>

        <div className="footer-column">
          <h3>Customer Care</h3>
          <a href="mailto:hello@mati.com">Shipping</a>
          <a href="mailto:hello@mati.com">Returns</a>
          <a href="mailto:hello@mati.com">Help Center</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} MATI. All rights reserved.</p>
        <p>Designed for modern living.</p>
      </div>
    </footer>
  );
}
