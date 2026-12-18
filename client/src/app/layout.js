import "./globals.css";

import { CartProvider } from "@/components/cart/CartProvider";
import { WishlistProvider } from "@/components/wishlist/WishlistProvider";
import GlobalHeader from "@/components/layout/GlobalHeader";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <CartProvider>
          <WishlistProvider>
            <GlobalHeader />
            {children}
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
