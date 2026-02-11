import Link from "next/link";
import { LayoutDashboard, Package, ShoppingBag, ArrowLeft, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cookies } from "next/headers";
import { logoutAction } from "@/app/actions";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const isLoggedIn = cookieStore.has("admin_session");

  if (!isLoggedIn) {
     return (
        <div className="min-h-screen bg-slate-50">
           {children}
        </div>
     );
  }

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col fixed h-full z-10">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <ShoppingBag className="h-6 w-6" />
            StyleHub Admin
          </h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Button variant="ghost" asChild className="w-full justify-start gap-2 text-slate-300 hover:text-white hover:bg-slate-800">
            <Link href="/admin">
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </Link>
          </Button>
          <Button variant="ghost" asChild className="w-full justify-start gap-2 text-slate-300 hover:text-white hover:bg-slate-800">
            <Link href="/admin/products">
              <Package className="h-4 w-4" />
              Produk
            </Link>
          </Button>
        </nav>
        <div className="p-4 border-t border-slate-800 space-y-2">
           <form action={logoutAction}>
              <Button variant="ghost" className="w-full justify-start gap-2 text-red-400 hover:text-red-300 hover:bg-slate-800">
                <LogOut className="h-4 w-4" />
                Keluar
              </Button>
           </form>
           <Button variant="outline" asChild className="w-full gap-2 text-slate-900 border-slate-700 hover:bg-slate-800 hover:text-white">
              <Link href="/">
                 <ArrowLeft className="h-4 w-4" />
                 Ke Website
              </Link>
           </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8 bg-slate-50 min-h-screen">
        {children}
      </main>
    </div>
  );
}
