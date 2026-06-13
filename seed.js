import dotenv from 'dotenv';
dotenv.config();

import sequelize from './config/database.js';
import Product from './models/Product.js';
import Category from './models/Category.js';

async function seed() {
  await sequelize.authenticate();
  console.log('Connected to DB');

  // 1. Delete all old products & categories
  await Product.destroy({ where: {}, truncate: true, cascade: true });
  await Category.destroy({ where: {}, truncate: true, cascade: true });
  console.log('Old data cleared');

  // 2. Create clean categories
  const categories = await Category.bulkCreate([
    { id: 1, name: "Phones",    description: "Smartphones and accessories" },
    { id: 2, name: "Computers", description: "Laptops and desktops" },
    { id: 3, name: "Gaming",    description: "Gaming gear and consoles" },
    { id: 4, name: "Clothing",  description: "Fashion and apparel" },
    { id: 5, name: "Cameras",   description: "Photo and video cameras" },
  ], { ignoreDuplicates: true });
  console.log('Categories created:', categories.length);

  // 3. Create products with real images
  const products = await Product.bulkCreate([
    // Phones
    {
      title: "iPhone 15 Pro",
      description: "Apple's flagship smartphone with titanium design",
      price: 999,
      stock: 50,
      image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&q=80",
      badge: "New",
      discount: 0,
      categoryId: 1,
    },
    {
      title: "Samsung Galaxy S24",
      description: "Samsung's latest flagship with AI features",
      price: 849,
      stock: 40,
      image: "https://images.unsplash.com/photo-1707841261249-b825de8b0bc4?w=400&q=80",
      badge: "Hot",
      discount: 10,
      categoryId: 1,
    },
    {
      title: "Google Pixel 8",
      description: "Pure Android experience with amazing camera",
      price: 699,
      stock: 30,
      image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80",
      badge: null,
      discount: 5,
      categoryId: 1,
    },
    // Computers
    {
      title: "MacBook Pro M3",
      description: "Apple's most powerful laptop with M3 chip",
      price: 1999,
      stock: 20,
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80",
      badge: "New",
      discount: 0,
      categoryId: 2,
    },
    {
      title: "Dell XPS 15",
      description: "Premium Windows laptop with OLED display",
      price: 1599,
      stock: 15,
      image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80",
      badge: null,
      discount: 15,
      categoryId: 2,
    },
    {
      title: "Lenovo ThinkPad X1",
      description: "Business laptop built for productivity",
      price: 1299,
      stock: 25,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80",
      badge: null,
      discount: 8,
      categoryId: 2,
    },
    // Gaming
    {
      title: "PlayStation 5",
      description: "Sony's next-gen gaming console",
      price: 499,
      stock: 10,
      image: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&q=80",
      badge: "Hot",
      discount: 0,
      categoryId: 3,
    },
    {
      title: "Xbox Series X",
      description: "Microsoft's most powerful console ever",
      price: 499,
      stock: 12,
      image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400&q=80",
      badge: null,
      discount: 0,
      categoryId: 3,
    },
    {
      title: "Razer BlackWidow V4",
      description: "Professional mechanical gaming keyboard",
      price: 159,
      stock: 60,
      image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&q=80",
      badge: null,
      discount: 20,
      categoryId: 3,
    },
    // Clothing
    {
      title: "Nike Air Max 270",
      description: "Comfortable and stylish sneakers",
      price: 129,
      stock: 100,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
      badge: "Sale",
      discount: 25,
      categoryId: 4,
    },
    {
      title: "Adidas Ultraboost 23",
      description: "High-performance running shoes",
      price: 179,
      stock: 80,
      image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&q=80",
      badge: null,
      discount: 10,
      categoryId: 4,
    },
    // Cameras
    {
      title: "Sony A7R V",
      description: "61MP full-frame mirrorless camera",
      price: 3899,
      stock: 8,
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80",
      badge: "New",
      discount: 0,
      categoryId: 5,
    },
    {
      title: "Canon EOS R6",
      description: "Fast and versatile mirrorless camera",
      price: 2499,
      stock: 12,
      image: "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=400&q=80",
      badge: null,
      discount: 12,
      categoryId: 5,
    },
  ]);

  console.log('Products created:', products.length);
  console.log('✅ Seeding complete!');
  process.exit(0);
}

seed().catch(err => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
