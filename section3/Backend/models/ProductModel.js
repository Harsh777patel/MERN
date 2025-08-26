const { Schema, model } = require('../connection');

const mySchema = new Schema({
    name: String,
    brand: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true, },
    createdAt: { type: Date, default: Date.now }
});

module.exports = model('product', mySchema);