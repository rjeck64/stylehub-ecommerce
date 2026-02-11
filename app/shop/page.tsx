import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";
import { ProductFilters } from "@/components/product-filters";
import { Suspense } from "react";

interface ShopPageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    sort?: string;
  }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { q, category, sort } = await searchParams;

  let filteredProducts = [...products];

  // 1. Search Filter
  if (q) {
    const query = q.toLowerCase();
    filteredProducts = filteredProducts.filter((p) =>
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query)
    );
  }

  // 2. Category Filter
  if (category) {
    filteredProducts = filteredProducts.filter((p) => p.category === category);
  }

  // 3. Sorting
  if (sort) {
    switch (sort) {
      case "price_asc":
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case "best_seller":
        filteredProducts.sort((a, b) => (b.sold || 0) - (a.sold || 0));
        break;
      case "newest":
      default:
        // Assuming mock data has dateAdded, or just use default order (which is loosely categories)
        // If we implemented dateAdded in products.ts, we sort by it.
        filteredProducts.sort((a, b) => new Date(b.dateAdded || "").getTime() - new Date(a.dateAdded || "").getTime());
        break;
    }
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-10">
      <div className="flex flex-col gap-4 mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Katalog Lengkap</h1>
        <p className="text-muted-foreground">
          {filteredProducts.length} produk ditemukan {q ? `untuk pencarian "${q}"` : ""}
        </p>
      </div>

      <SuspenseWrapper>
        <ProductFilters />
      </SuspenseWrapper>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-lg text-muted-foreground">Tidak ada produk yang ditemukan.</p>
        </div>
      )}
    </div>
  );
}

function SuspenseWrapper({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="h-10 w-full bg-muted animate-pulse rounded-md" />}>
      {children}
    </Suspense>
  )
}
