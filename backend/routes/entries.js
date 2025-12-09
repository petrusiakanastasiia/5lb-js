const express = require('express');
const router = express.Router();
const Entry = require('../models/Entry');

router.get('/', async (req, res) => {
    try {
        const entries = await Entry.find().sort({ createdAt: -1 });
        res.json(entries);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

router.post('/', async (req, res) => {
    try {
        const { title, rating, review } = req.body;
        if (!title || !rating || !review) {
            return res.status(400).json({ error: 'All fields are required' });
        }
        const entry = new Entry({ title, rating, review });
        await entry.save();
        res.status(201).json(entry);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;