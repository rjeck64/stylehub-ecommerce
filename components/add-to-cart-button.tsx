"use client";

import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { Product } from "@/lib/products";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    addItem(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <Button size="lg" className="flex-1 gap-2 bg-primary hover:bg-primary/90" onClick={handleAdd}>
      <ShoppingCart className="h-5 w-5" />
      {isAdded ? "Berhasil Masuk Keranjang" : "Masukkkan Keranjang"}
    </Button>
  );
}
