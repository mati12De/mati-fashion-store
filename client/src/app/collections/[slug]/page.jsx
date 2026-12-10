import Link from "next/link";
import { notFound } from "next/navigation";

import { categories } from "@/data/categories";
import { products } from "@/data/products";
import CollectionProductList from "@/components/collections/CollectionProductList";

const collectionProductCategories = {
  outerwear: ["Outerwear"],
  tailoring: ["Bottoms"],
  essentials: ["Essentials"],
  footwear: ["Footwear"],
};

function getCategory(slug) {
  return categories.find((item) => item.path === slug);
}

export function generateStaticParams() {
  return categories.map((item) => ({
    slug: item.path,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getCategory(slug);

  if (!category) {
    return {
      title: "Collection | MATI",
    };
  }

  return {
    title: `${category.name} | MATI`,
    description: category.description,
  };
}

export default async function CollectionPage({ params }) {
  const { slug } = await params;

  const category = getCategory(slug);

  if (!category) {
    notFound();
  }

  const allowedCategories =
    category.productCategories ?? collectionProductCategories[slug] ?? [];

  const collectionProducts = products.filter((product) =>
    allowedCategories.includes(product.category),
  );

  const count = collectionProducts.length;

  return (
    <main className="collection-page">
      <div className="collection-breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>{category.name}</span>
      </div>

      <header className="collection-header">
        <span className="section-label">MATI COLLECTION</span>

        <h1>{category.name}</h1>

        <p>{category.description}</p>

        <span className="collection-count">
          {count} {count === 1 ? "PRODUCT" : "PRODUCTS"}
        </span>
      </header>

      {count > 0 ? (
        <CollectionProductList products={collectionProducts} />
      ) : (
        <div className="collection-empty">
          <span className="section-label">COMING SOON</span>

          <h2>Something new is taking shape.</h2>

          <p>
            We&apos;re preparing this collection. Check back soon to discover
            the latest MATI pieces.
          </p>

          <Link href="/" className="primary-button">
            Explore All Collections
          </Link>
        </div>
      )}
    </main>
  );
}
