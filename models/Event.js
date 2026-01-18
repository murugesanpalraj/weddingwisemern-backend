const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    type: { type: String, required: true }, // Ceremony, Reception, etc.
    date: { type: Date, required: true },
    time: { type: String, required: true },
    location: { type: String, required: true },
    description: { type: String },
    guestCount: { type: Number, default: 0 },
    budget: { type: Number, default: 0 },
    decorationTheme: { type: String },
    cateringType: { type: String },
    musicType: { type: String },
    photographyStyle: { type: String },
    preferences: {
        decorationTheme: String,
        cateringType: String,
        musicType: String
    }
}, { timestamps: true });

module.exports = mongoose.model('Event', EventSchema);
