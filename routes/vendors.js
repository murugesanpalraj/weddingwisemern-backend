const express = require('express');
const router = express.Router();
const Vendor = require('../models/Vendor');
const auth = require('../middleware/auth');

// Get all vendors (Filterable)
router.get('/', async (req, res) => {
    try {
        const { category, location } = req.query;
        let query = {};
        if (category) query.category = category;
        if (location) query.location = new RegExp(location, 'i');

        const vendors = await Vendor.find(query);
        res.json(vendors);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Add new vendor
router.post('/', auth, async (req, res) => {
    try {
        const vendor = new Vendor({
            ...req.body,
            user: req.user.id
        });
        await vendor.save();
        res.json(vendor);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Update vendor
router.put('/:id', auth, async (req, res) => {
    try {
        const vendor = await Vendor.findById(req.params.id);
        if (!vendor) return res.status(404).json({ msg: 'Vendor not found' });
        
        // Allow users to edit only their own vendors
        if (vendor.user && vendor.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }
        
        const updatedVendor = await Vendor.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(updatedVendor);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Delete vendor
router.delete('/:id', auth, async (req, res) => {
    try {
        const vendor = await Vendor.findById(req.params.id);
        if (!vendor) return res.status(404).json({ msg: 'Vendor not found' });
        
        // Allow users to delete only their own vendors
        if (vendor.user && vendor.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }
        
        await Vendor.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Vendor deleted' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Seed Initial Data (Helper)
router.post('/seed', async (req, res) => {
    const vendors = [
        { name: "Grand Palace Venue", category: "Venue", priceRange: "₹50,000-2,00,000", location: "Mumbai", phone: "+91 9876543210", email: "contact@grandpalace.com", description: "Luxury wedding venue with traditional Indian architecture", imageUrl: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=500&q=60" },
        { name: "Snap-Perfect Photo", category: "Photography", priceRange: "₹25,000-75,000", location: "Delhi", phone: "+91 9876543211", email: "info@snapperfect.com", description: "Professional wedding photography with candid and traditional styles", imageUrl: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=500&q=60" },
        { name: "Delight Catering", category: "Catering", priceRange: "₹500-1,500 per plate", location: "Bangalore", phone: "+91 9876543212", email: "orders@delightcatering.com", description: "Multi-cuisine catering specializing in North and South Indian dishes", imageUrl: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=500&q=60" },
        { name: "Melodic Sounds", category: "Music", priceRange: "₹15,000-40,000", location: "Chennai", phone: "+91 9876543213", email: "bookings@melodicsounds.com", description: "Live band and DJ services for all wedding functions", imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=500&q=60" },
        { name: "Floral Dreams", category: "Decor", priceRange: "₹20,000-80,000", location: "Pune", phone: "+91 9876543214", email: "info@floraldreams.com", description: "Complete wedding decoration with fresh flowers and elegant themes", imageUrl: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=500&q=60" }
    ];
    await Vendor.insertMany(vendors);
    res.json({ msg: "Vendors seeded" });
});

module.exports = router;
