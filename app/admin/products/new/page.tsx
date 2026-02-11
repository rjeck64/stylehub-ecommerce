import { ProductForm } from "@/components/admin/product-form";

export default function NewProductPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">Tambah Produk Baru</h2>
      <ProductForm />
    </div>
  );
}
