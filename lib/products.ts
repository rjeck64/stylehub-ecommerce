export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  rating: number;
  sold: number;
  dateAdded: string;
}

// Curated list of reliable Unsplash images to prevent 404s
const IMAGE_POOL = {
  Wanita: [
    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&auto=format&fit=crop", // Pink
    "https://images.unsplash.com/photo-1582234033069-7c85848df419?q=80&w=800&auto=format&fit=crop", // Silk
    "https://images.unsplash.com/photo-1620799140408-ed5341cd2431?q=80&w=800&auto=format&fit=crop", // White/Black
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop", // Model
    "https://images.unsplash.com/photo-1584270275553-96b6e4e83f3d?q=80&w=800&auto=format&fit=crop", // Robe
    "https://images.unsplash.com/photo-1605763240004-7e93b172d754?q=80&w=800&auto=format&fit=crop", // Cozy
  ],
  Pria: [
    "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?q=80&w=800&auto=format&fit=crop", // Blue Pattern
    "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=800&auto=format&fit=crop", // Shorts
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop", // T-shirt
    "https://images.unsplash.com/photo-1516257984-b1b4d8c92305?q=80&w=800&auto=format&fit=crop", // Man model
    "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop", // Stripe
  ],
  Anak: [
    "https://images.unsplash.com/photo-1510227272981-87123e259b17?q=80&w=800&auto=format&fit=crop", // Kid
    "https://images.unsplash.com/photo-1522771930-78848d9293e8?q=80&w=800&auto=format&fit=crop", // Baby
    "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?q=80&w=800&auto=format&fit=crop", // Kid playing
    "https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?q=80&w=800&auto=format&fit=crop", // Girl
    "https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=800&auto=format&fit=crop", // Boy
  ],
  "Satu Set": [
    "https://images.unsplash.com/photo-1522771753035-10a137d1f142?q=80&w=800&auto=format&fit=crop", // Family/Group
    "https://images.unsplash.com/photo-1609176166070-6535fa324707?q=80&w=800&auto=format&fit=crop", // Family
    "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=800&auto=format&fit=crop", // Couple/Friends
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop", // Couple
  ]
};

const getRandomImage = (category: string, index: number) => {
  const pool = IMAGE_POOL[category as keyof typeof IMAGE_POOL] || IMAGE_POOL["Wanita"];
  return pool[index % pool.length];
};

const generateProducts = (): Product[] => {
  const products: Product[] = [
    // --- WANITA ---
    {
      id: "w1",
      name: "Set Piyama Sutra Satin Premium Black",
      price: 185000,
      image: IMAGE_POOL.Wanita[2],
      category: "Wanita",
      description: "Piyama satin hitam elegan dengan detail piping putih. Bahan sutra sintetis yang sangat lembut dan adem di kulit.",
      rating: 4.8, sold: 120, dateAdded: "2023-10-01"
    },
    {
      id: "w2",
      name: "Daster Katun Jepang Floral Pink",
      price: 95000,
      image: IMAGE_POOL.Wanita[0],
      category: "Wanita",
      description: "Daster rumahan bahan katun Jepang asli. Motif bunga pink cantik, menyerap keringat dengan baik.",
      rating: 4.5, sold: 85, dateAdded: "2023-10-05"
    },
    {
      id: "w3",
      name: "Kimono Tidur Rayon Navy",
      price: 150000,
      image: IMAGE_POOL.Wanita[4],
      category: "Wanita",
      description: "Kimono tidur multifungsi bahan rayon viscose. Warna navy tidak mudah pudar, cocok untuk outer santai.",
      rating: 4.7, sold: 60, dateAdded: "2023-10-10"
    },
    {
      id: "w4",
      name: "Baju Tidur Gamis Kaos Grey",
      price: 135000,
      image: IMAGE_POOL.Wanita[3],
      category: "Wanita",
      description: "Gamis tidur longgar bahan kaos combed 30s. Sangat nyaman untuk ibu hamil dan menyusui.",
      rating: 4.6, sold: 90, dateAdded: "2023-10-15"
    },
    {
      id: "w5",
      name: "Lingerie Satin Lace Red",
      price: 220000,
      image: IMAGE_POOL.Wanita[1],
      category: "Wanita",
      description: "Set lingerie satin merah maroon dengan aksen renda premium. Tali bisa diatur sesuai ukuran.",
      rating: 4.9, sold: 45, dateAdded: "2023-10-20"
    },
    
    // --- PRIA ---
    {
      id: "p1",
      name: "Piyama Pria Katun Kotak Navy",
      price: 210000,
      image: IMAGE_POOL.Pria[0],
      category: "Pria",
      description: "Piyama pria klasik motif kotak navy. Bahan katun 100%, kancing depan full.",
      rating: 4.7, sold: 95, dateAdded: "2023-10-02"
    },
    {
      id: "p2",
      name: "Celana Tidur Pendek Grey",
      price: 75000,
      image: IMAGE_POOL.Pria[1],
      category: "Pria",
      description: "Celana pendek santai warna abu. Karet pinggang nyaman, ada kantong samping.",
      rating: 4.4, sold: 300, dateAdded: "2023-10-07"
    },
    {
      id: "p3",
      name: "Kaos Tidur Polos Hitam",
      price: 65000,
      image: IMAGE_POOL.Pria[2],
      category: "Pria",
      description: "Kaos basic hitam bahan bamboo cotton, super adem dan anti bakteri.",
      rating: 4.6, sold: 500, dateAdded: "2023-10-17"
    },
    {
      id: "p4",
      name: "Celana Panjang Jogger Tidur",
      price: 95000,
      image: IMAGE_POOL.Pria[3],
      category: "Pria",
      description: "Jogger pants bahan baby terry. Cocok untuk tidur di ruangan ber-AC.",
      rating: 4.5, sold: 120, dateAdded: "2023-10-22"
    },

    // --- ANAK ---
    {
      id: "k1",
      name: "Set Piyama Anak Dinosaurus",
      price: 120000,
      image: IMAGE_POOL.Anak[0],
      category: "Anak",
      description: "Setelan panjang anak motif dino lucu. Bahan 100% katun, aman untuk kulit sensitif.",
      rating: 4.9, sold: 250, dateAdded: "2023-10-03"
    },
    {
      id: "k2",
      name: "Baju Tidur Bayi Jumper",
      price: 85000,
      image: IMAGE_POOL.Anak[1],
      category: "Anak",
      description: "Sleepsuit/jumper bayi tutup kaki. Kancing snap memudahkan ganti popok.",
      rating: 4.7, sold: 220, dateAdded: "2023-10-18"
    },
    {
      id: "k3",
      name: "Setelan Tidur Kaos Polos",
      price: 90000,
      image: IMAGE_POOL.Anak[2],
      category: "Anak",
      description: "Setelan kaos dan celana pendek polos warna cerah (Kuning/Biru/Merah).",
      rating: 4.4, sold: 130, dateAdded: "2023-11-14"
    },
    {
      id: "k4",
      name: "Piyama Anak Motif Hewan",
      price: 125000,
      image: IMAGE_POOL.Anak[3],
      category: "Anak",
      description: "Motif edukasi hewan-hewan hutan. Lucu dan mendidik.",
      rating: 4.7, sold: 110, dateAdded: "2023-12-05"
    },

    // --- SATU SET ---
    {
      id: "s1",
      name: "Piyama Couple Mom & Kids",
      price: 250000,
      image: IMAGE_POOL["Satu Set"][0],
      category: "Satu Set",
      description: "Paket hemat baju tidur ibu dan anak motif senada.",
      rating: 4.9, sold: 60, dateAdded: "2023-10-04"
    },
    {
      id: "s2",
      name: "Family Set Eid Mubarak",
      price: 450000,
      image: IMAGE_POOL["Satu Set"][1],
      category: "Satu Set",
      description: "Seragam piyama keluarga untuk lebaran/santai di rumah hari raya.",
      rating: 4.8, sold: 20, dateAdded: "2023-10-09"
    },
    {
      id: "s3",
      name: "Set Piyama Bestie Twin",
      price: 300000,
      image: IMAGE_POOL["Satu Set"][2],
      category: "Satu Set",
      description: "Beli 2 lebih hemat! Piyama kembaran motif abstrak aesthetic untuk bestie.",
      rating: 4.6, sold: 80, dateAdded: "2023-10-19"
    },
  ];

  // Fill up to 50
  const fillers: Product[] = [];
  for(let i = 0; i < 35; i++) {
     const cat = ["Wanita", "Pria", "Anak", "Satu Set"][i % 4];
     fillers.push({
        id: `f${i}`,
        name: `Koleksi Tidur ${cat} Series ${i+1}`,
        price: 75000 + (i * 1500),
        image: getRandomImage(cat, i),
        category: cat,
        description: "Baju tidur nyaman kualitas premium dengan harga terjangkau. Tersedia berbagai ukuran.",
        rating: 4.2 + ((i % 5)*0.1),
        sold: 20 + i,
        dateAdded: "2023-01-01"
     });
  }

  return [...products, ...fillers];
};

export const products = generateProducts();
