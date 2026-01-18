const mongoose = require('mongoose');

const VendorSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    category: { type: String, required: true }, // Catering, Photography, Venue
    priceRange: { type: String, required: true },
    rating: { type: Number, default: 4.5 },
    location: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    description: { type: String },
    imageUrl: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Vendor', VendorSchema);
