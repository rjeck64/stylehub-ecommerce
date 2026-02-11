"use client";

import { ImageWithFallback } from "./ui/image-with-fallback";
import Link from "next/link";
import { Product } from "@/lib/products";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/cart-context";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  return (
    <Card className="overflow-hidden group border-0 shadow-sm hover:shadow-lg transition-all duration-300">
      <CardContent className="p-0 relative aspect-3/4">
        <Link href={`/product/${product.id}`}>
          <ImageWithFallback
            src={product.image}
            fallbackSrc="https://placehold.co/600x800/e2e8f0/1e293b?text=StyleHub"
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </Link>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4 p-4">
        <div className="space-y-1 w-full">
          <Link href={`/product/${product.id}`} className="hover:underline">
            <h3 className="font-semibold text-lg leading-none tracking-tight truncate">
              {product.name}
            </h3>
          </Link>
          <p className="text-sm text-muted-foreground">{product.category}</p>
        </div>
        <div className="flex items-center justify-between w-full mt-2">
          <p className="font-bold text-lg">
            {new Intl.NumberFormat("id-ID", {
              style: "currency",
              currency: "IDR",
              minimumFractionDigits: 0,
            }).format(product.price)}
          </p>
          <Button size="sm" className="gap-2" onClick={() => addItem(product)}>
            <ShoppingCart className="h-4 w-4" />
            Beli
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
