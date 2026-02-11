import { getProducts } from "@/lib/db";
import { seedProducts } from "@/app/actions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, DollarSign } from "lucide-react";

export default async function AdminDashboard() {
  // Auto-seed if empty
  await seedProducts();
  
  const products = await getProducts();
  
  // Calculate stats
  const totalProducts = products.length;
  // A simple fake stat for total value of inventory
  const totalValue = products.reduce((acc, curr) => acc + curr.price, 0);

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Produk</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProducts}</div>
            <p className="text-xs text-muted-foreground">
              Item aktif di katalog
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Estimasi Nilai Stok</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
               {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(totalValue)}
            </div>
            <p className="text-xs text-muted-foreground">
              Total harga semua produk
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
