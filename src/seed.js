const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Item = require('./models/Item');
const Category = require('./models/Category');

dotenv.config();

const seed = async () => {
  try {
    await connectDB();
    await Item.deleteMany();
    await Category.deleteMany();

    const categories = await Category.insertMany([
      { name: 'Electronics', description: 'Gadgets and devices' },
      { name: 'Office Supplies', description: 'Paper, pens, and accessories' },
      { name: 'Hardware', description: 'Tools and building supplies' },
    ]);

    const items = [
      { name: 'Wireless Mouse', sku: 'ELEC-001', description: 'Ergonomic wireless mouse', category: categories[0]._id, quantity: 25, price: 19.99, location: 'Warehouse A' },
      { name: 'A4 Paper (500 sheets)', sku: 'OFF-001', description: 'High quality A4 copy paper', category: categories[1]._id, quantity: 100, price: 9.99, location: 'Warehouse B' },
      { name: 'Hammer', sku: 'HW-001', description: '16oz steel hammer', category: categories[2]._id, quantity: 50, price: 12.5, location: 'Warehouse C' }
    ];

    await Item.insertMany(items);
    console.log('Seed data inserted');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
