import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative w-full h-[600px] flex items-center justify-center overflow-hidden bg-black/10">
       <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat">
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      <div className="relative z-10 container flex flex-col items-center text-center gap-4 px-4 md:px-6">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl/none text-white drop-shadow-md">
          Tidur Nyenyak, Gaya Tetap On
        </h1>
        <p className="max-w-[600px] text-gray-100 md:text-xl drop-shadow-sm font-medium">
          Temukan koleksi piyama dan baju tidur premium dengan bahan ternyaman.
        </p>
        <div className="flex flex-col gap-2 min-[400px]:flex-row mt-4">
          <Button size="lg" className="bg-white text-primary hover:bg-gray-100 font-bold" asChild>
            <Link href="/shop">
              Belanja Sekarang <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
