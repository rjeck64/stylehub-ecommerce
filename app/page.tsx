import { Hero } from "@/components/hero";
import { ProductCard } from "@/components/product-card";
import { getProducts } from "@/lib/db";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

export default async function Home() {
  // Fetch products from DB
  const allProducts = await getProducts();
  // Take first 4 products as featured
  const featuredProducts = allProducts.slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      
      {/* Categories Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-2xl font-bold text-center mb-8">Kategori Pilihan</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Wanita", img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format&fit=crop" },
              { name: "Pria", img: "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?q=80&w=600&auto=format&fit=crop" },
              { name: "Anak", img: "https://images.unsplash.com/photo-1510227272981-87123e259b17?q=80&w=600&auto=format&fit=crop" },
              { name: "Satu Set", img: "https://images.unsplash.com/photo-1536640712-4d4c36ff0e4e?q=80&w=600&auto=format&fit=crop" }
            ].map((cat) => (
              <Link key={cat.name} href={`/shop?category=${cat.name}`} className="group cursor-pointer relative overflow-hidden rounded-lg aspect-4/5 bg-background shadow-sm hover:shadow-md transition-all border">
                 <div className="absolute inset-0">
                    <ImageWithFallback src={cat.img} alt={cat.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                 </div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-bold text-xl text-white drop-shadow-md">{cat.name}</span>
                 </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Produk Unggulan</h2>
              <p className="text-muted-foreground mt-1">Pilihan terbaik untuk kenyamanan tidur Anda.</p>
            </div>
            <Button variant="ghost" asChild className="gap-1">
              <Link href="/shop">
                Lihat Semua <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Wanita Section */}
      <section className="py-12 bg-pink-50/50">
        <div className="container mx-auto px-4 md:px-6">
           <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold tracking-tight text-pink-900">Cantik & Nyaman (Wanita)</h2>
              <Link href="/shop?category=Wanita" className="text-sm font-medium text-pink-700 hover:underline">
                Lihat Semua
              </Link>
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {allProducts.filter(p => p.category === "Wanita").slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
           </div>
        </div>
      </section>

      {/* Pria Section */}
      <section className="py-12">
        <div className="container mx-auto px-4 md:px-6">
           <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">Maskulin & Santai (Pria)</h2>
              <Link href="/shop?category=Pria" className="text-sm font-medium text-slate-700 hover:underline">
                Lihat Semua
              </Link>
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {allProducts.filter(p => p.category === "Pria").slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
           </div>
        </div>
      </section>

       {/* Anak Section */}
      <section className="py-12 bg-yellow-50/50">
        <div className="container mx-auto px-4 md:px-6">
           <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold tracking-tight text-yellow-800">Ceria & Menggemaskan (Anak)</h2>
              <Link href="/shop?category=Anak" className="text-sm font-medium text-yellow-700 hover:underline">
                Lihat Semua
              </Link>
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {allProducts.filter(p => p.category === "Anak").slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
           </div>
        </div>
      </section>

      {/* Satu Set Section */}
      <section className="py-12">
        <div className="container mx-auto px-4 md:px-6">
           <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold tracking-tight text-purple-900">Kompak & Serasi (Satu Set)</h2>
              <Link href="/shop?category=Satu Set" className="text-sm font-medium text-purple-700 hover:underline">
                Lihat Semua
              </Link>
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {allProducts.filter(p => p.category === "Satu Set").slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
           </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Kenapa Belanja di StyleHub?</h2>
            <p className="text-muted-foreground mt-2">Kami mengutamakan kualitas dan kenyamanan tidur Anda.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-background rounded-xl shadow-sm border">
               <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sparkles"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
               </div>
               <h3 className="font-bold text-lg mb-2">Bahan Premium</h3>
               <p className="text-muted-foreground text-sm">Menggunakan katun Jepang, sutra, dan rayon berkualitas tinggi yang adem di kulit.</p>
            </div>
            <div className="p-6 bg-background rounded-xl shadow-sm border">
               <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-truck"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
               </div>
               <h3 className="font-bold text-lg mb-2">Pengiriman Cepat</h3>
               <p className="text-muted-foreground text-sm">Pesanan diproses dalam 24 jam. Gratis ongkir khusus area Jabodetabek.</p>
            </div>
            <div className="p-6 bg-background rounded-xl shadow-sm border">
               <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-smile"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>
               </div>
               <h3 className="font-bold text-lg mb-2">Jaminan Kepuasan</h3>
               <p className="text-muted-foreground text-sm">Garansi retur jika barang tidak sesuai atau cacat produksi.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Kata Mereka</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
             <div className="bg-muted/40 p-6 rounded-lg">
                <p className="italic text-muted-foreground mb-4">"Suka banget sama piyama satinnya! Bahan adem, ga gerah dipake tidur. Pengirimannya juga cepet banget."</p>
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden relative">
                      {/* Avatar placeholder */}
                      <svg className="w-full h-full text-gray-400" fill="currentColor" viewBox="0 0 24 24"><path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                   </div>
                   <div>
                      <p className="font-bold text-sm">Sari, Jakarta</p>
                      <p className="text-xs text-primary">Pembeli Terverifikasi</p>
                   </div>
                </div>
             </div>
             <div className="bg-muted/40 p-6 rounded-lg">
                <p className="italic text-muted-foreground mb-4">"Beliin buat anak, motif dinonya lucu banget. Anakku jadi seneng pake baju tidur. Recommended!"</p>
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden relative">
                     <svg className="w-full h-full text-gray-400" fill="currentColor" viewBox="0 0 24 24"><path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                   </div>
                   <div>
                      <p className="font-bold text-sm">Budi, Bandung</p>
                      <p className="text-xs text-primary">Pembeli Terverifikasi</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
