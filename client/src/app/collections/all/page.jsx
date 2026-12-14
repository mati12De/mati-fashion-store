import Link from "next/link";
import { products } from "@/data/products";
import CollectionProductList from "@/components/collections/CollectionProductList";

export const metadata = {
  title: "All Products | MATI",
  description: "Explore all MATI fashion collections.",
};

export default function AllProductsPage() {
  return (
    <main className="collection-page">
      <div className="collection-breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>All Products</span>
      </div>

      <header className="collection-header">
        <span className="section-label">MATI COLLECTION</span>
        <h1>All Products</h1>
        <p>Discover the complete MATI collection.</p>

        <span className="collection-count">{products.length} PRODUCTS</span>
      </header>

      <CollectionProductList products={products} />
    </main>
  );
}
