const mongoose = require('mongoose');
const Product = require('./models/product-model');
const config = require('config');

// Connect to MongoDB
mongoose.connect(config.get("MONGODB_URI"))
  .then(() => console.log('Connected to MongoDB for seeding'))
  .catch(err => {
    console.error('Failed to connect to MongoDB', err);
    process.exit(1);
  });

const dummyProducts = [
  {
    name: "Premium Wireless Headphones",
    price: 12999,
    discount: 1500,
    bgcolor: "#1e293b",
    panelcolor: "#0f172a",
    textcolor: "#ffffff",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
  },
  {
    name: "Minimalist Smart Watch",
    price: 8500,
    discount: 500,
    bgcolor: "#334155",
    panelcolor: "#1e293b",
    textcolor: "#f8fafc",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60"
  },
  {
    name: "Classic Leather Backpack",
    price: 5499,
    discount: 0,
    bgcolor: "#92400e",
    panelcolor: "#78350f",
    textcolor: "#fef3c7",
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=60"
  },
  {
    name: "Mechanical Gaming Keyboard",
    price: 10200,
    discount: 1200,
    bgcolor: "#171717",
    panelcolor: "#0a0a0a",
    textcolor: "#38bdf8",
    imageUrl: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&auto=format&fit=crop&q=60"
  }
];

async function seedProducts() {
  try {
    for (const item of dummyProducts) {
      console.log(`Fetching image for ${item.name}...`);
      const response = await fetch(item.imageUrl);
      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      console.log(`Creating product: ${item.name}`);
      await Product.create({
        name: item.name,
        price: item.price,
        discount: item.discount,
        bgcolor: item.bgcolor,
        panelcolor: item.panelcolor,
        textcolor: item.textcolor,
        image: buffer
      });
    }

    console.log('Successfully added all dummy products!');
  } catch (error) {
    console.error('Error seeding products:', error);
  } finally {
    mongoose.connection.close();
  }
}

seedProducts();
