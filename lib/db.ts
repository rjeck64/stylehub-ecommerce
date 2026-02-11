import fs from 'fs';
import path from 'path';
import { Product } from './products';

// Define the path to the JSON file
const dataFilePath = path.join(process.cwd(), 'data', 'products.json');

// Ensure the data directory exists
const dataDir = path.dirname(dataFilePath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

export async function getProducts(): Promise<Product[]> {
  try {
    if (!fs.existsSync(dataFilePath)) {
      return [];
    }
    const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
    return JSON.parse(fileContent) as Product[];
  } catch (error) {
    console.error("Error reading products:", error);
    return [];
  }
}

export async function saveProducts(products: Product[]): Promise<void> {
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify(products, null, 2), 'utf-8');
  } catch (error) {
    console.error("Error saving products:", error);
    throw new Error("Failed to save products");
  }
}

export async function getProductById(id: string): Promise<Product | undefined> {
  const products = await getProducts();
  return products.find((p) => p.id === id);
}

export async function createProduct(product: Product): Promise<void> {
  const products = await getProducts();
  products.push(product);
  await saveProducts(products);
}

export async function updateProduct(id: string, updates: Partial<Product>): Promise<void> {
  const products = await getProducts();
  const index = products.findIndex((p) => p.id === id);
  if (index !== -1) {
    products[index] = { ...products[index], ...updates };
    await saveProducts(products);
  }
}

export async function deleteProduct(id: string): Promise<void> {
  let products = await getProducts();
  products = products.filter((p) => p.id !== id);
  await saveProducts(products);
}
