"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { addProductAction, updateProductAction } from "@/app/actions";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Product } from "@/lib/products";

interface ProductFormProps {
  product?: Product; // If provided, we are in Edit mode
}

export function ProductForm({ product }: ProductFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    
    try {
      if (product) {
        await updateProductAction(product.id, formData);
      } else {
        await addProductAction(formData);
      }
      router.push("/admin/products");
      router.refresh(); // Ensure data is fresh
    } catch (error) {
      console.error("Failed to save product", error);
      alert("Gagal menyimpan produk");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl bg-white p-6 rounded-lg border">
      <div className="space-y-2">
        <Label htmlFor="name">Nama Produk</Label>
        <Input
          id="name"
          name="name"
          defaultValue={product?.name}
          required
          placeholder="Contoh: Piyama Satin Premium"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
           <Label htmlFor="price">Harga (IDR)</Label>
           <Input
             id="price"
             name="price"
             type="number"
             defaultValue={product?.price}
             required
             placeholder="150000"
           />
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Kategori</Label>
          <Select name="category" defaultValue={product?.category || "Wanita"}>
            <SelectTrigger>
              <SelectValue placeholder="Pilih Kategori" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Wanita">Wanita</SelectItem>
              <SelectItem value="Pria">Pria</SelectItem>
              <SelectItem value="Anak">Anak</SelectItem>
              <SelectItem value="Satu Set">Satu Set</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="image">URL Gambar</Label>
        <Input
          id="image"
          name="image"
          defaultValue={product?.image}
          required
          placeholder="https://..."
        />
        <p className="text-xs text-muted-foreground">
           Disclaimer: Untuk prototipe ini, gunakan URL gambar eksternal (Unsplash, dll).
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Deskripsi</Label>
        <Textarea
          id="description"
          name="description"
          defaultValue={product?.description}
          required
          placeholder="Jelaskan detail produk..."
          rows={5}
        />
      </div>

      <div className="flex justify-end gap-4">
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Batal
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? "Menyimpan..." : product ? "Simpan Perubahan" : "Buat Produk"}
        </Button>
      </div>
    </form>
  );
}
