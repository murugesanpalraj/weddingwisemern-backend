const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Budget = require('../models/Budget');

router.get('/', auth, async (req, res) => {
    try {
        const budgets = await Budget.find({ user: req.user.id });
        res.json(budgets);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

router.post('/', auth, async (req, res) => {
    try {
        const newBudget = new Budget({ ...req.body, user: req.user.id });
        const budget = await newBudget.save();
        res.json(budget);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

router.delete('/:id', auth, async (req, res) => {
    try {
        await Budget.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Budget item removed' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;
