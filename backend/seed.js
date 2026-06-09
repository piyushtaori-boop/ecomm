const dotenv = require('dotenv');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
dotenv.config();

const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected for seeding...');
};

const users = [
  {
    name: 'Admin User',
    email: 'admin@fashionstore.com',
    password: 'admin123',
    role: 'admin',
  },
  {
    name: 'Jane Doe',
    email: 'jane@example.com',
    password: 'password123',
  },
  {
    name: 'John Smith',
    email: 'john@example.com',
    password: 'password123',
  },
];

const products = [
  {
    name: 'Silk Wrap Midi Dress',
    description: 'Elegant silk wrap dress with a flattering silhouette. Perfect for evening events or a sophisticated day look. Features a V-neckline, adjustable tie waist, and midi length.',
    price: 189,
    comparePrice: 240,
    category: 'women',
    subCategory: 'dresses',
    tags: ['dress', 'silk', 'evening', 'wrap'],
    brand: 'Lumière',
    material: '100% Silk',
    careInstructions: 'Dry clean only',
    isFeatured: true,
    isNew: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800', alt: 'Silk Wrap Midi Dress' },
      { url: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800', alt: 'Silk Wrap Midi Dress back' },
    ],
    variants: [
      { size: 'XS', color: 'Ivory', colorHex: '#FFFFF0', stock: 5 },
      { size: 'S', color: 'Ivory', colorHex: '#FFFFF0', stock: 8 },
      { size: 'M', color: 'Ivory', colorHex: '#FFFFF0', stock: 10 },
      { size: 'L', color: 'Ivory', colorHex: '#FFFFF0', stock: 6 },
      { size: 'S', color: 'Blush', colorHex: '#FFB6C1', stock: 7 },
      { size: 'M', color: 'Blush', colorHex: '#FFB6C1', stock: 9 },
      { size: 'L', color: 'Blush', colorHex: '#FFB6C1', stock: 4 },
    ],
  },
  {
    name: 'Linen Wide-Leg Trousers',
    description: 'Relaxed linen wide-leg trousers with a high waist and pleated front. Breathable and stylish for warm weather.',
    price: 124,
    comparePrice: 0,
    category: 'women',
    subCategory: 'pants',
    tags: ['pants', 'linen', 'wide-leg', 'summer'],
    brand: 'Lumière',
    material: '100% Linen',
    careInstructions: 'Machine wash cold, tumble dry low',
    isFeatured: true,
    isNew: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4a7a?w=800', alt: 'Linen Wide-Leg Trousers' },
    ],
    variants: [
      { size: 'XS', color: 'Sand', colorHex: '#C2B280', stock: 6 },
      { size: 'S', color: 'Sand', colorHex: '#C2B280', stock: 10 },
      { size: 'M', color: 'Sand', colorHex: '#C2B280', stock: 12 },
      { size: 'L', color: 'Sand', colorHex: '#C2B280', stock: 8 },
      { size: 'XL', color: 'Sand', colorHex: '#C2B280', stock: 5 },
      { size: 'S', color: 'Black', colorHex: '#000000', stock: 10 },
      { size: 'M', color: 'Black', colorHex: '#000000', stock: 14 },
      { size: 'L', color: 'Black', colorHex: '#000000', stock: 9 },
    ],
  },
  {
    name: 'Tailored Blazer',
    description: 'A sharp, structured blazer with notched lapels and a single button closure. Crafted from premium wool blend for a polished professional look.',
    price: 245,
    comparePrice: 310,
    category: 'women',
    subCategory: 'jackets',
    tags: ['blazer', 'wool', 'professional', 'tailored'],
    brand: 'Lumière',
    material: '70% Wool, 30% Polyester',
    careInstructions: 'Dry clean only',
    isFeatured: false,
    isNew: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800', alt: 'Tailored Blazer' },
    ],
    variants: [
      { size: 'XS', color: 'Camel', colorHex: '#C19A6B', stock: 4 },
      { size: 'S', color: 'Camel', colorHex: '#C19A6B', stock: 7 },
      { size: 'M', color: 'Camel', colorHex: '#C19A6B', stock: 8 },
      { size: 'L', color: 'Camel', colorHex: '#C19A6B', stock: 5 },
      { size: 'S', color: 'Charcoal', colorHex: '#36454F', stock: 6 },
      { size: 'M', color: 'Charcoal', colorHex: '#36454F', stock: 9 },
      { size: 'L', color: 'Charcoal', colorHex: '#36454F', stock: 7 },
    ],
  },
  {
    name: 'Slim Fit Oxford Shirt',
    description: 'A classic slim-fit Oxford shirt crafted from premium cotton. Features a button-down collar and chest pocket. Versatile enough for office or casual wear.',
    price: 89,
    comparePrice: 0,
    category: 'men',
    subCategory: 'shirts',
    tags: ['shirt', 'oxford', 'slim-fit', 'cotton'],
    brand: 'Atelier H',
    material: '100% Cotton',
    careInstructions: 'Machine wash cold, hang dry',
    isFeatured: true,
    isNew: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800', alt: 'Slim Fit Oxford Shirt' },
    ],
    variants: [
      { size: 'S', color: 'White', colorHex: '#FFFFFF', stock: 15 },
      { size: 'M', color: 'White', colorHex: '#FFFFFF', stock: 20 },
      { size: 'L', color: 'White', colorHex: '#FFFFFF', stock: 18 },
      { size: 'XL', color: 'White', colorHex: '#FFFFFF', stock: 12 },
      { size: 'S', color: 'Light Blue', colorHex: '#ADD8E6', stock: 12 },
      { size: 'M', color: 'Light Blue', colorHex: '#ADD8E6', stock: 16 },
      { size: 'L', color: 'Light Blue', colorHex: '#ADD8E6', stock: 14 },
    ],
  },
  {
    name: 'Merino Wool Crewneck',
    description: 'Luxuriously soft merino wool crewneck sweater. Lightweight yet warm, perfect for layering across seasons. Timeless fit that looks great with everything.',
    price: 165,
    comparePrice: 210,
    category: 'men',
    subCategory: 'knitwear',
    tags: ['sweater', 'merino', 'wool', 'crewneck'],
    brand: 'Atelier H',
    material: '100% Merino Wool',
    careInstructions: 'Hand wash cold, lay flat to dry',
    isFeatured: true,
    isNew: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=800', alt: 'Merino Wool Crewneck' },
    ],
    variants: [
      { size: 'S', color: 'Navy', colorHex: '#000080', stock: 8 },
      { size: 'M', color: 'Navy', colorHex: '#000080', stock: 12 },
      { size: 'L', color: 'Navy', colorHex: '#000080', stock: 10 },
      { size: 'XL', color: 'Navy', colorHex: '#000080', stock: 7 },
      { size: 'S', color: 'Forest Green', colorHex: '#228B22', stock: 6 },
      { size: 'M', color: 'Forest Green', colorHex: '#228B22', stock: 10 },
      { size: 'L', color: 'Forest Green', colorHex: '#228B22', stock: 8 },
    ],
  },
  {
    name: 'Leather Tote Bag',
    description: 'A spacious, structured leather tote bag with interior zip pocket and magnetic snap closure. Fits a 13-inch laptop. Handcrafted from full-grain leather.',
    price: 295,
    comparePrice: 380,
    category: 'accessories',
    subCategory: 'bags',
    tags: ['bag', 'leather', 'tote', 'handcrafted'],
    brand: 'Lumière',
    material: 'Full-grain Italian leather',
    careInstructions: 'Wipe clean with damp cloth, condition regularly',
    isFeatured: true,
    isNew: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800', alt: 'Leather Tote Bag' },
    ],
    variants: [
      { size: 'One Size', color: 'Tan', colorHex: '#D2B48C', stock: 10 },
      { size: 'One Size', color: 'Black', colorHex: '#000000', stock: 14 },
      { size: 'One Size', color: 'Burgundy', colorHex: '#800020', stock: 8 },
    ],
  },
  {
    name: 'Floral Sundress',
    description: 'Breezy floral sundress with adjustable spaghetti straps, smocked bodice, and tiered skirt. Perfect for warm days and garden parties.',
    price: 79,
    comparePrice: 99,
    category: 'sale',
    subCategory: 'dresses',
    tags: ['dress', 'floral', 'sundress', 'summer', 'sale'],
    brand: 'Lumière',
    material: '100% Viscose',
    careInstructions: 'Machine wash cold, hang dry',
    isFeatured: false,
    isNew: false,
    images: [
      { url: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800', alt: 'Floral Sundress' },
    ],
    variants: [
      { size: 'XS', color: 'Multi Floral', colorHex: '#FF69B4', stock: 5 },
      { size: 'S', color: 'Multi Floral', colorHex: '#FF69B4', stock: 8 },
      { size: 'M', color: 'Multi Floral', colorHex: '#FF69B4', stock: 10 },
      { size: 'L', color: 'Multi Floral', colorHex: '#FF69B4', stock: 6 },
    ],
  },
  {
    name: 'Kids Organic Cotton Set',
    description: 'Soft organic cotton top and pants set for kids. Hypoallergenic, breathable, and gentle on sensitive skin. Comes in playful colors.',
    price: 52,
    comparePrice: 0,
    category: 'kids',
    subCategory: 'sets',
    tags: ['kids', 'organic', 'cotton', 'set'],
    brand: 'Little Lumière',
    material: '100% Organic Cotton',
    careInstructions: 'Machine wash warm, tumble dry low',
    isFeatured: false,
    isNew: true,
    images: [
      { url: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800', alt: 'Kids Organic Cotton Set' },
    ],
    variants: [
      { size: '2T', color: 'Sky Blue', colorHex: '#87CEEB', stock: 10 },
      { size: '3T', color: 'Sky Blue', colorHex: '#87CEEB', stock: 12 },
      { size: '4T', color: 'Sky Blue', colorHex: '#87CEEB', stock: 10 },
      { size: '5T', color: 'Sky Blue', colorHex: '#87CEEB', stock: 8 },
      { size: '2T', color: 'Coral', colorHex: '#FF7F6E', stock: 9 },
      { size: '3T', color: 'Coral', colorHex: '#FF7F6E', stock: 11 },
    ],
  },
];

const seedDB = async () => {
  await connectDB();
  await User.deleteMany();
  await Product.deleteMany();
  await Order.deleteMany();

  const createdUsers = await User.create(users);
  console.log(`✅ ${createdUsers.length} users seeded`);

  const createdProducts = await Product.create(products);
  console.log(`✅ ${createdProducts.length} products seeded`);

  console.log('\n📋 Admin credentials:');
  console.log('   Email: admin@fashionstore.com');
  console.log('   Password: admin123');
  console.log('\n✨ Database seeded successfully!');
  process.exit(0);
};

seedDB().catch((err) => { console.error(err); process.exit(1); });
