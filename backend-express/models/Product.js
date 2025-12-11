// import mongoose from 'mongoose';

// const schema = new mongoose.Schema({
//   name: String,
//   brand: String,
//   category: String,
//   tags: [String],
//   price: Number,
//   description: String,
//   rating: Number,
// });

// export default mongoose.model('Product', schema);


import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: String },
  category: { type: String },
  tags: { type: [String], default: [] },
  price: { type: Number, required: true },
  description: { type: String, default: '' },
  rating: { type: Number, default: 0 },
  popularity: { type: Number, default: 0 },
  inStock: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Product || mongoose.model('Product', productSchema);
