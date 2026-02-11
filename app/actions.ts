"use server";

import { createProduct, deleteProduct, getProducts, updateProduct, saveProducts } from "@/lib/db";
import { Product } from "@/lib/products";
import { products as initialProducts } from "@/lib/products"; // Import seed data correctly
import { revalidatePath } from "next/cache";

// --- Seed Data ---
export async function seedProducts() {
  const currentProducts = await getProducts();
  if (currentProducts.length === 0) {
    await saveProducts(initialProducts);
    revalidatePath("/");
    revalidatePath("/shop");
    revalidatePath("/admin/products");
    return { success: true, message: "Database seeded successfully" };
  }
  return { success: false, message: "Database already has data" };
}

// --- CRUD Operations ---

export async function addProductAction(formData: FormData) {
  const name = formData.get("name") as string;
  const price = Number(formData.get("price"));
  const category = formData.get("category") as string;
  const description = formData.get("description") as string;
  const image = formData.get("image") as string; // We'll handle image Upload differently later, for now string URL

  const newProduct: Product = {
    id: `prod_${Date.now()}`,
    name,
    price,
    category,
    description,
    image: image || "https://placehold.co/600x800",
    rating: 0,
    sold: 0,
    dateAdded: new Date().toISOString(),
  };

  await createProduct(newProduct);
  revalidatePath("/admin/products");
  revalidatePath("/shop");
  return { success: true };
}

export async function deleteProductAction(id: string) {
  await deleteProduct(id);
  revalidatePath("/admin/products");
  revalidatePath("/shop");
  return { success: true };
}

export async function updateProductAction(id: string, formData: FormData) {
  const updates: Partial<Product> = {};
  
  if (formData.has("name")) updates.name = formData.get("name") as string;
  if (formData.has("price")) updates.price = Number(formData.get("price"));
  if (formData.has("category")) updates.category = formData.get("category") as string;
  if (formData.has("description")) updates.description = formData.get("description") as string;
  if (formData.has("image")) updates.image = formData.get("image") as string;

  await updateProduct(id, updates);
  revalidatePath("/admin/products");
  revalidatePath("/shop");
  return { success: true };
}

// --- Auth ---

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginAction(prevState: any, formData: FormData) {
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  // Hardcoded credentials for MVP
  if (username === "admin" && password === "admin123") {
    (await cookies()).set("admin_session", "true", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
    });
    redirect("/admin");
  } else {
    return { error: "Username atau Password salah" };
  }
}

export async function logoutAction() {
  (await cookies()).delete("admin_session");
  redirect("/admin/login");
}
