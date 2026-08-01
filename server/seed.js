const mongoose = require("mongoose");
require("dotenv").config();

const Coffee = require("./models/Coffee");

const coffees = [
  {
    name: "Cappuccino",
    description: "Rich espresso topped with steamed milk foam.",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d",
    votes: 0,
  },
  {
    name: "Latte",
    description: "Smooth espresso blended with creamy steamed milk.",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772",
    votes: 0,
  },
  {
    name: "Espresso",
    description: "Strong and bold coffee with rich flavor.",
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e1a",
    votes: 0,
  },
  {
    name: "Mocha",
    description: "Delicious combination of espresso and chocolate.",
    image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e",
    votes: 0,
  },
  {
    name: "Americano",
    description: "Espresso combined with hot water for a smooth taste.",
    image: "https://images.unsplash.com/photo-1551030173-122aabc4489c",
    votes: 0,
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await Coffee.deleteMany();

    await Coffee.insertMany(coffees);

    console.log("Coffee data inserted successfully");

    await mongoose.connection.close();
  } catch (error) {
    console.error("Error:", error);
  }
};

seedDatabase();