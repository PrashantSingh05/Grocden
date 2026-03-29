const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => { console.error(err); process.exit(1); });

const Product = require('./models/Product');

const products = [
  // ─── FRUITS ───────────────────────────────────────
  { name: 'Banana', category: 'Fruits', price: 50, discountPrice: 40, unit: '1 dozen', stock: 100, isAvailable: true, description: 'Fresh ripe bananas' },
  { name: 'Apple (Shimla)', category: 'Fruits', price: 180, discountPrice: 150, unit: '1 kg', stock: 80, isAvailable: true, description: 'Crisp Shimla apples' },
  { name: 'Mango (Alphonso)', category: 'Fruits', price: 350, discountPrice: 299, unit: '1 kg', stock: 50, isAvailable: true, description: 'Premium Alphonso mangoes' },
  { name: 'Watermelon', category: 'Fruits', price: 80, discountPrice: 60, unit: '1 piece (~2 kg)', stock: 40, isAvailable: true, description: 'Fresh seedless watermelon' },
  { name: 'Papaya', category: 'Fruits', price: 70, discountPrice: 55, unit: '1 piece (~1 kg)', stock: 60, isAvailable: true, description: 'Ripe papaya' },
  { name: 'Grapes (Green)', category: 'Fruits', price: 120, discountPrice: 99, unit: '500 g', stock: 70, isAvailable: true, description: 'Fresh seedless green grapes' },
  { name: 'Pomegranate', category: 'Fruits', price: 160, discountPrice: 130, unit: '1 kg', stock: 45, isAvailable: true, description: 'Fresh pomegranates' },
  { name: 'Orange', category: 'Fruits', price: 90, discountPrice: 75, unit: '1 kg', stock: 90, isAvailable: true, description: 'Juicy Nagpur oranges' },

  // ─── VEGETABLES ───────────────────────────────────
  { name: 'Tomato', category: 'Vegetables', price: 40, discountPrice: 30, unit: '1 kg', stock: 150, isAvailable: true, description: 'Fresh farm tomatoes' },
  { name: 'Onion', category: 'Vegetables', price: 35, discountPrice: 28, unit: '1 kg', stock: 200, isAvailable: true, description: 'Red onions' },
  { name: 'Potato', category: 'Vegetables', price: 30, discountPrice: 25, unit: '1 kg', stock: 200, isAvailable: true, description: 'Fresh potatoes' },
  { name: 'Spinach', category: 'Vegetables', price: 25, unit: '500 g', stock: 80, isAvailable: true, description: 'Leafy fresh spinach' },
  { name: 'Capsicum (Green)', category: 'Vegetables', price: 60, discountPrice: 50, unit: '500 g', stock: 60, isAvailable: true, description: 'Fresh green bell pepper' },
  { name: 'Carrot', category: 'Vegetables', price: 45, discountPrice: 38, unit: '1 kg', stock: 90, isAvailable: true, description: 'Fresh orange carrots' },
  { name: 'Cauliflower', category: 'Vegetables', price: 50, discountPrice: 40, unit: '1 piece', stock: 70, isAvailable: true, description: 'Fresh white cauliflower' },
  { name: 'Cucumber', category: 'Vegetables', price: 30, unit: '500 g', stock: 100, isAvailable: true, description: 'Crisp fresh cucumbers' },
  { name: 'Bitter Gourd (Karela)', category: 'Vegetables', price: 55, unit: '500 g', stock: 50, isAvailable: true, description: 'Fresh bitter gourd' },
  { name: 'Brinjal (Eggplant)', category: 'Vegetables', price: 40, unit: '500 g', stock: 60, isAvailable: true, description: 'Purple brinjal' },
  { name: 'Ginger', category: 'Vegetables', price: 20, unit: '100 g', stock: 150, isAvailable: true, description: 'Fresh ginger root' },
  { name: 'Garlic', category: 'Vegetables', price: 25, unit: '100 g', stock: 150, isAvailable: true, description: 'Fresh garlic bulbs' },
  { name: 'Green Chilli', category: 'Vegetables', price: 15, unit: '100 g', stock: 200, isAvailable: true, description: 'Fresh hot green chillies' },
  { name: 'Coriander (Dhaniya)', category: 'Vegetables', price: 10, unit: '1 bunch', stock: 200, isAvailable: true, description: 'Fresh coriander leaves' },

  // ─── DAIRY ────────────────────────────────────────
  { name: 'Amul Full Cream Milk', category: 'Dairy', price: 31, unit: '500 ml', stock: 200, isAvailable: true, description: 'Pasteurized full cream milk' },
  { name: 'Amul Dahi (Curd)', category: 'Dairy', price: 44, discountPrice: 40, unit: '400 g', stock: 120, isAvailable: true, description: 'Fresh set dahi' },
  { name: 'Amul Butter', category: 'Dairy', price: 58, unit: '100 g', stock: 100, isAvailable: true, description: 'Salted butter' },
  { name: 'Amul Cheese Slices', category: 'Dairy', price: 125, discountPrice: 110, unit: '200 g (10 slices)', stock: 80, isAvailable: true, description: 'Processed cheese slices' },
  { name: 'Paneer Fresh', category: 'Dairy', price: 90, discountPrice: 80, unit: '200 g', stock: 100, isAvailable: true, description: 'Fresh cottage cheese' },
  { name: 'Amul Lassi', category: 'Dairy', price: 30, unit: '200 ml', stock: 150, isAvailable: true, description: 'Sweet mango lassi' },
  { name: 'Eggs (Dozen)', category: 'Dairy', price: 80, discountPrice: 72, unit: '12 pieces', stock: 100, isAvailable: true, description: 'Farm fresh eggs' },

  // ─── BREAD & BREAKFAST ───────────────────────────
  { name: 'Britannia Bread (White)', category: 'Dairy', price: 42, unit: '400 g', stock: 100, isAvailable: true, description: 'Soft sliced white bread' },
  { name: 'Britannia Brown Bread', category: 'Dairy', price: 46, unit: '400 g', stock: 80, isAvailable: true, description: 'Whole wheat brown bread' },
  { name: 'Quaker Oats', category: 'Grains', price: 120, discountPrice: 99, unit: '500 g', stock: 80, isAvailable: true, description: 'Easy cook rolled oats' },
  { name: 'Kelloggs Corn Flakes', category: 'Grains', price: 220, discountPrice: 189, unit: '500 g', stock: 60, isAvailable: true, description: 'Classic corn flakes' },
  { name: 'Muesli', category: 'Grains', price: 250, discountPrice: 210, unit: '400 g', stock: 50, isAvailable: true, description: 'Multigrain muesli with fruits' },

  // ─── GRAINS & STAPLES ────────────────────────────
  { name: 'Aashirvaad Atta', category: 'Grains', price: 290, discountPrice: 265, unit: '5 kg', stock: 100, isAvailable: true, description: 'Whole wheat atta' },
  { name: 'India Gate Basmati Rice', category: 'Grains', price: 350, discountPrice: 320, unit: '5 kg', stock: 80, isAvailable: true, description: 'Premium basmati rice' },
  { name: 'Tata Salt', category: 'Grains', price: 24, unit: '1 kg', stock: 200, isAvailable: true, description: 'Iodised rock salt' },
  { name: 'Sugar', category: 'Grains', price: 50, unit: '1 kg', stock: 150, isAvailable: true, description: 'Refined white sugar' },
  { name: 'Toor Dal', category: 'Grains', price: 140, discountPrice: 125, unit: '1 kg', stock: 100, isAvailable: true, description: 'Split pigeon peas' },
  { name: 'Moong Dal', category: 'Grains', price: 150, discountPrice: 130, unit: '1 kg', stock: 90, isAvailable: true, description: 'Split moong beans' },
  { name: 'Chana Dal', category: 'Grains', price: 100, discountPrice: 88, unit: '1 kg', stock: 90, isAvailable: true, description: 'Split chickpeas' },
  { name: 'Fortune Sunflower Oil', category: 'Grains', price: 155, discountPrice: 140, unit: '1 litre', stock: 100, isAvailable: true, description: 'Refined sunflower oil' },
  { name: 'Saffola Gold Oil', category: 'Grains', price: 185, discountPrice: 165, unit: '1 litre', stock: 80, isAvailable: true, description: 'Blended cooking oil' },
  { name: 'MDH Garam Masala', category: 'Grains', price: 75, discountPrice: 65, unit: '100 g', stock: 100, isAvailable: true, description: 'Aromatic garam masala blend' },
  { name: 'Turmeric Powder', category: 'Grains', price: 45, unit: '100 g', stock: 150, isAvailable: true, description: 'Pure haldi powder' },
  { name: 'Red Chilli Powder', category: 'Grains', price: 50, unit: '100 g', stock: 150, isAvailable: true, description: 'Kashmiri red chilli powder' },
  { name: 'Almonds', category: 'Grains', price: 299, discountPrice: 260, unit: '250 g', stock: 60, isAvailable: true, description: 'California almonds' },
  { name: 'Cashews', category: 'Grains', price: 350, discountPrice: 310, unit: '250 g', stock: 60, isAvailable: true, description: 'Premium whole cashews' },

  // ─── SNACKS ───────────────────────────────────────
  { name: "Lay's Classic Salted", category: 'Snacks', price: 20, unit: '52 g', stock: 200, isAvailable: true, description: 'Classic salted potato chips' },
  { name: "Lay's Magic Masala", category: 'Snacks', price: 20, unit: '52 g', stock: 200, isAvailable: true, description: 'Magic masala chips' },
  { name: 'Haldiram Bhujia', category: 'Snacks', price: 60, discountPrice: 52, unit: '200 g', stock: 100, isAvailable: true, description: 'Crispy sev bhujia' },
  { name: 'Haldiram Aloo Bhujia', category: 'Snacks', price: 55, discountPrice: 48, unit: '200 g', stock: 100, isAvailable: true, description: 'Spicy aloo namkeen' },
  { name: 'Parle-G Biscuits', category: 'Snacks', price: 10, unit: '100 g', stock: 300, isAvailable: true, description: 'Classic glucose biscuits' },
  { name: 'Britannia Good Day', category: 'Snacks', price: 30, unit: '120 g', stock: 150, isAvailable: true, description: 'Cashew butter cookies' },
  { name: 'Oreo Original', category: 'Snacks', price: 30, discountPrice: 25, unit: '100 g', stock: 150, isAvailable: true, description: 'Chocolate sandwich cookies' },
  { name: 'Dairy Milk Silk', category: 'Snacks', price: 99, discountPrice: 89, unit: '60 g', stock: 100, isAvailable: true, description: 'Smooth milk chocolate' },
  { name: 'KitKat', category: 'Snacks', price: 40, unit: '4-finger bar', stock: 150, isAvailable: true, description: 'Crispy wafer chocolate' },
  { name: '5 Star', category: 'Snacks', price: 20, unit: '40 g', stock: 200, isAvailable: true, description: 'Caramel chocolate bar' },
  { name: 'Maggi 2-Minute Noodles', category: 'Snacks', price: 14, unit: '70 g', stock: 300, isAvailable: true, description: 'Masala instant noodles' },
  { name: 'Yippee Noodles', category: 'Snacks', price: 14, unit: '70 g', stock: 200, isAvailable: true, description: 'Long slurpy noodles' },
  { name: 'Kurkure Masala Munch', category: 'Snacks', price: 20, unit: '65 g', stock: 200, isAvailable: true, description: 'Twisted corn snack' },
  { name: 'Too Yumm! Rice Puffs', category: 'Snacks', price: 20, discountPrice: 18, unit: '60 g', stock: 150, isAvailable: true, description: 'Baked rice puff snack' },

  // ─── BEVERAGES ────────────────────────────────────
  { name: 'Coca-Cola', category: 'Beverages', price: 40, unit: '500 ml', stock: 200, isAvailable: true, description: 'Classic cola drink' },
  { name: 'Pepsi', category: 'Beverages', price: 40, unit: '500 ml', stock: 200, isAvailable: true, description: 'Refreshing cola' },
  { name: 'Sprite', category: 'Beverages', price: 40, unit: '500 ml', stock: 150, isAvailable: true, description: 'Lemon-lime soda' },
  { name: 'Thums Up', category: 'Beverages', price: 40, unit: '500 ml', stock: 150, isAvailable: true, description: 'Strong cola' },
  { name: 'Red Bull Energy Drink', category: 'Beverages', price: 125, discountPrice: 110, unit: '250 ml', stock: 100, isAvailable: true, description: 'Energy drink with caffeine' },
  { name: 'Monster Energy (Green)', category: 'Beverages', price: 150, discountPrice: 135, unit: '500 ml', stock: 80, isAvailable: true, description: 'Monster original energy drink' },
  { name: 'Raw Pressery Apple Juice', category: 'Beverages', price: 130, discountPrice: 110, unit: '250 ml', stock: 80, isAvailable: true, description: 'Cold pressed apple juice' },
  { name: 'Paper Boat Aamras', category: 'Beverages', price: 40, unit: '200 ml', stock: 120, isAvailable: true, description: 'Traditional aam ras' },
  { name: 'Tropicana Orange Juice', category: 'Beverages', price: 99, discountPrice: 85, unit: '1 litre', stock: 80, isAvailable: true, description: '100% orange juice' },
  { name: 'Tata Tea Gold', category: 'Beverages', price: 199, discountPrice: 180, unit: '250 g', stock: 80, isAvailable: true, description: 'Premium blend tea' },
  { name: 'Nescafe Classic', category: 'Beverages', price: 250, discountPrice: 220, unit: '100 g', stock: 80, isAvailable: true, description: 'Pure instant coffee' },
  { name: 'Bisleri Mineral Water', category: 'Beverages', price: 20, unit: '1 litre', stock: 300, isAvailable: true, description: 'Pure packaged drinking water' },
  { name: 'Kinley Water', category: 'Beverages', price: 20, unit: '1 litre', stock: 300, isAvailable: true, description: 'Packaged mineral water' },

  // ─── HOME & CLEANING ──────────────────────────────
  { name: 'Ariel Detergent Powder', category: 'Cleaning', price: 215, discountPrice: 190, unit: '1 kg', stock: 80, isAvailable: true, description: 'Stain removal detergent' },
  { name: 'Surf Excel Matic', category: 'Cleaning', price: 199, discountPrice: 175, unit: '1 kg', stock: 80, isAvailable: true, description: 'Front/top load detergent' },
  { name: 'Vim Dishwash Gel', category: 'Cleaning', price: 90, discountPrice: 79, unit: '500 ml', stock: 100, isAvailable: true, description: 'Lemon dish soap' },
  { name: 'Colin Glass Cleaner', category: 'Cleaning', price: 99, discountPrice: 89, unit: '500 ml', stock: 80, isAvailable: true, description: 'Glass & surface cleaner' },
  { name: 'Harpic Toilet Cleaner', category: 'Cleaning', price: 105, discountPrice: 94, unit: '500 ml', stock: 80, isAvailable: true, description: 'Powerful toilet cleaner' },
  { name: 'Lizol Floor Cleaner', category: 'Cleaning', price: 115, discountPrice: 99, unit: '500 ml', stock: 80, isAvailable: true, description: 'Pine floor disinfectant' },
  { name: 'Scotch-Brite Scrub Pad', category: 'Cleaning', price: 45, unit: '3 pieces', stock: 100, isAvailable: true, description: 'Kitchen scrub pads' },
  { name: 'Tissue Paper Rolls', category: 'Cleaning', price: 180, discountPrice: 150, unit: '6 rolls', stock: 80, isAvailable: true, description: 'Soft 2-ply tissue' },
  { name: 'Garbage Bags', category: 'Cleaning', price: 90, discountPrice: 75, unit: '30 pieces', stock: 100, isAvailable: true, description: 'Large black garbage bags' },
  { name: 'Odonil Air Freshener', category: 'Cleaning', price: 75, unit: '250 ml', stock: 80, isAvailable: true, description: 'Rose air freshener spray' },

  // ─── PERSONAL CARE ────────────────────────────────
  { name: 'Dove Soap', category: 'Personal Care', price: 55, discountPrice: 48, unit: '75 g', stock: 100, isAvailable: true, description: 'Moisturising beauty bar' },
  { name: 'Dettol Soap', category: 'Personal Care', price: 48, unit: '75 g', stock: 100, isAvailable: true, description: 'Antibacterial protection soap' },
  { name: "Dove Men's Shampoo", category: 'Personal Care', price: 199, discountPrice: 175, unit: '340 ml', stock: 60, isAvailable: true, description: 'Anti-dandruff shampoo' },
  { name: 'Pantene Smooth Shampoo', category: 'Personal Care', price: 199, discountPrice: 170, unit: '340 ml', stock: 60, isAvailable: true, description: 'Smooth & silky shampoo' },
  { name: 'Colgate MaxFresh', category: 'Personal Care', price: 99, discountPrice: 89, unit: '150 g', stock: 100, isAvailable: true, description: 'Cool mint toothpaste' },
  { name: 'Oral-B Toothbrush', category: 'Personal Care', price: 60, discountPrice: 50, unit: '1 piece', stock: 80, isAvailable: true, description: 'Indicator soft toothbrush' },
  { name: 'Lakme Sunscreen SPF 50', category: 'Personal Care', price: 249, discountPrice: 220, unit: '50 ml', stock: 50, isAvailable: true, description: 'Daily UV protection sunscreen' },
  { name: "Nivea Men's Face Wash", category: 'Personal Care', price: 149, discountPrice: 130, unit: '100 ml', stock: 60, isAvailable: true, description: 'Oil control face wash' },
  { name: 'Vaseline Intensive Care Lotion', category: 'Personal Care', price: 175, discountPrice: 155, unit: '200 ml', stock: 70, isAvailable: true, description: 'Deep restore body lotion' },
  { name: 'Whisper Ultra Pads', category: 'Personal Care', price: 89, discountPrice: 79, unit: '15 pads', stock: 80, isAvailable: true, description: 'Ultra thin sanitary pads' },
  { name: 'Gillette Mach3 Razor', category: 'Personal Care', price: 199, discountPrice: 175, unit: '1 razor + 1 blade', stock: 60, isAvailable: true, description: '3-blade shaving razor' },
  { name: 'Fogg Deodorant', category: 'Personal Care', price: 225, discountPrice: 199, unit: '150 ml', stock: 60, isAvailable: true, description: 'Long lasting body spray' },
];

async function seed() {
  try {
    const existing = await Product.countDocuments();
    if (existing > 0) {
      console.log(`⚠️  ${existing} products already exist. Adding new ones only (skipping duplicates)...`);
    }

    let added = 0;
    let skipped = 0;
    for (const p of products) {
      const exists = await Product.findOne({ name: p.name });
      if (exists) { skipped++; continue; }
      await new Product(p).save();
      added++;
    }

    console.log(`\n✅ Done! Added ${added} new products | Skipped ${skipped} duplicates`);
    console.log(`📦 Total in DB: ${await Product.countDocuments()}`);
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
