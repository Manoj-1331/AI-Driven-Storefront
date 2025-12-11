import mongoose from 'mongoose';
import Product from './models/Product.js';

mongoose.connect('mongodb://localhost:27017/eshop').then(async () => {
  await Product.deleteMany({});
  await Product.insertMany([
    {
      name: 'Basic Tee',
      brand: 'Acme',
      category: 'Men',
      tags: ['clothing'],
      price: 499,
      description: 'Comfort cotton tee',
      rating: 4.3
    }
  ]);
  console.log('Seeded.');
  process.exit(0);
});
