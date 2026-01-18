const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Event = require('../models/Event');

// Get all events for user
router.get('/', auth, async (req, res) => {
    try {
        const events = await Event.find({ user: req.user.id }).sort({ date: 1 });
        res.json(events);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Create event
router.post('/', auth, async (req, res) => {
    try {
        const newEvent = new Event({ ...req.body, user: req.user.id });
        const event = await newEvent.save();
        res.json(event);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Update event
router.put('/:id', auth, async (req, res) => {
    try {
        let event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ msg: 'Event not found' });
        if (event.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

        event = await Event.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
        res.json(event);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Delete event
router.delete('/:id', auth, async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ msg: 'Event not found' });
        if (event.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

        await Event.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Event removed' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;
