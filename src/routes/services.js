const express = require('express');
const router = express.Router();

// Get all services
router.get('/', (req, res) => {
    // Mock data for now - will be replaced with database later
    const services = [
        {
            id: 1,
            name: 'House Cleaning',
            description: 'Complete house cleaning service',
            price: 100,
            duration: '2-3 hours'
        },
        {
            id: 2,
            name: 'Office Cleaning',
            description: 'Professional office cleaning service',
            price: 150,
            duration: '3-4 hours'
        }
    ];
    res.json(services);
});

// Get service by ID
router.get('/:id', (req, res) => {
    // Mock implementation
    const service = {
        id: parseInt(req.params.id),
        name: 'House Cleaning',
        description: 'Complete house cleaning service',
        price: 100,
        duration: '2-3 hours'
    };
    res.json(service);
});

module.exports = router;