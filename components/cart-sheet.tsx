"use client";

import Link from "next/link";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Trash2, Plus, Minus } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { ImageWithFallback } from "./ui/image-with-fallback";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export function CartSheet() {
  const { items, removeItem, updateQuantity, totalItems, totalPrice } = useCart();

  const handleCheckout = () => {
    const waNumber = "6282312686861"; // Example number
    const orderList = items
      .map(
        (item, index) =>
          `${index + 1}. ${item.product.name} - ${formatPrice(item.product.price)} x ${item.quantity}`
      )
      .join("\n");
    
    const message = `Halo, saya ingin memesan pakaian tidur:\n\n${orderList}\n\nTotal: ${formatPrice(totalPrice)}\n\nMohon diproses.`;
    const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(waLink, "_blank");
  };

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label="Keranjang">
          <ShoppingBag className="h-5 w-5" />
          {totalItems > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px]">
              {totalItems}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Keranjang Belanja ({totalItems})</SheetTitle>
        </SheetHeader>
        
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center flex-1 space-y-4">
            <div className="bg-muted p-6 rounded-full">
               <ShoppingBag className="h-10 w-10 text-muted-foreground" />
            </div>
            <div className="text-center">
              <p className="text-lg font-bold">
                Keranjang masih kosong
              </p>
              <p className="text-sm text-muted-foreground mt-1 text-center max-w-xs">
                 Belum ada barang yang dipilih. Yuk, cari piyama favoritmu sekarang!
              </p>
            </div>
            <SheetTrigger asChild>
              <Button asChild className="mt-4">
                <Link href="/shop">
                   Mulai Belanja
                </Link>
              </Button>
            </SheetTrigger>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto -mx-6 px-6 my-4">
              <div className="flex flex-col gap-6">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-4 p-2 rounded-lg hover:bg-muted/30 transition-colors">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md border text-muted-foreground">
                      <ImageWithFallback
                        src={item.product.image}
                        fallbackSrc="https://placehold.co/200x200/e2e8f0/1e293b?text=Item"
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex justify-between gap-2">
                        <div>
                          <h3 className="font-medium leading-snug line-clamp-2">
                            {item.product.name}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {item.product.category}
                          </p>
                        </div>
                        <p className="font-bold text-sm">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2 border rounded-md p-1">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-6 w-6"
                            onClick={() => updateQuantity(item.product.id, -1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="text-sm w-4 text-center">{item.quantity}</span>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-6 w-6"
                            onClick={() => updateQuantity(item.product.id, 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive/90 hover:bg-destructive/10"
                          onClick={() => removeItem(item.product.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-4 p-4 bg-background">
              <Separator />
              <div className="flex items-center justify-between font-bold text-lg">
                <span>Total Estimasi</span>
                <span className="text-primary">{formatPrice(totalPrice)}</span>
              </div>
              <Button className="w-full" size="lg" onClick={handleCheckout}>
                Pesan via WhatsApp
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
