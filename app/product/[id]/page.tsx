import { Button } from "@/components/ui/button";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, Truck, ShieldCheck, ArrowLeft, Star } from "lucide-react";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductById } from "@/lib/db";
import { products } from "@/lib/products"; // Keep for generateStaticParams

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  // WhatsApp Message
  const waNumber = "6282312686861";
  const message = `Halo, saya tertarik dengan produk ini: ${product.name} - ${new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(product.price)}`;
  const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="container px-4 md:px-6 py-10">
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> Kembali ke Katalog
      </Link>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* Image Gallery */}
        <div className="relative aspect-square overflow-hidden rounded-xl border bg-muted shadow-sm">
          <ImageWithFallback
            src={product.image}
            fallbackSrc="https://placehold.co/800x800/e2e8f0/1e293b?text=Product"
            alt={product.name}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
                {product.category}
              </Badge>
              {product.rating > 0 && (
                <div className="flex items-center gap-1 text-sm font-medium text-yellow-600">
                  <Star className="h-4 w-4 fill-yellow-500" />
                  {product.rating} ({product.sold} terjual)
                </div>
              )}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{product.name}</h1>
            <div className="mt-4 text-3xl font-bold text-primary">
              {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(product.price)}
            </div>
          </div>

          <div className="prose prose-sm text-muted-foreground">
            <p>{product.description}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-4">
             <AddToCartButton product={product} />
             <Button size="lg" variant="outline" className="gap-2 w-full sm:w-auto" asChild>
                <Link href={waLink} target="_blank">
                  <MessageCircle className="h-5 w-5 text-green-600" />
                  Tanya Penjual
                </Link>
             </Button>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6 p-4 bg-muted/40 rounded-lg border border-dashed">
            <div className="flex items-center gap-3">
              <Truck className="h-5 w-5 text-muted-foreground" />
              <div className="text-sm">
                <p className="font-medium">Pengiriman Cepat</p>
                <p className="text-muted-foreground text-xs">Dikirim hari yang sama</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-muted-foreground" />
              <div className="text-sm">
                <p className="font-medium">Jaminan Asli</p>
                <p className="text-muted-foreground text-xs">100% bahan berkualitas</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
