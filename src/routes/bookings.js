const express = require('express');
const router = express.Router();

// Validate booking data
const validateBooking = (data) => {
    const errors = [];
    
    if (!data.service) errors.push('Service type is required');
    if (!data.date) errors.push('Date is required');
    if (!data.time) errors.push('Time is required');
    if (!data.name) errors.push('Name is required');
    if (!data.email) errors.push('Email is required');
    if (!data.phone) errors.push('Phone number is required');
    if (!data.address) errors.push('Address is required');

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (data.email && !emailRegex.test(data.email)) {
        errors.push('Invalid email format');
    }

    // Validate phone format (simple validation)
    const phoneRegex = /^\+?[\d\s-]{10,}$/;
    if (data.phone && !phoneRegex.test(data.phone)) {
        errors.push('Invalid phone number format');
    }

    // Validate date (must be in the future)
    if (data.date) {
        const bookingDate = new Date(data.date + ' ' + (data.time || ''));
        if (bookingDate < new Date()) {
            errors.push('Booking date must be in the future');
        }
    }

    return errors;
};

// Get available time slots for a date
router.get('/available-slots', (req, res) => {
    const { date, service } = req.query;
    
    // Mock implementation - in a real app, this would check a database
    const timeSlots = [
        '09:00', '10:00', '11:00', '13:00', '14:00', '15:00'
    ];
    
    res.json({
        success: true,
        date,
        service,
        availableSlots: timeSlots
    });
});

// Create new booking
router.post('/', (req, res) => {
    const validationErrors = validateBooking(req.body);
    
    if (validationErrors.length > 0) {
        return res.status(400).json({
            success: false,
            errors: validationErrors
        });
    }

    // Mock implementation - in a real app, this would save to a database
    const booking = {
        id: Math.floor(Math.random() * 1000),
        ...req.body,
        status: 'pending',
        createdAt: new Date(),
        confirmationNumber: `BK${Date.now()}`
    };

    // Send confirmation
    // TODO: Implement email notification

    res.status(201).json({
        success: true,
        message: 'Booking created successfully!',
        booking,
        nextSteps: [
            'You will receive a confirmation email shortly',
            'Our team will contact you to confirm the details',
            'Please be available at the specified address during the scheduled time'
        ]
    });
});

// Get booking by ID
router.get('/:id', (req, res) => {
    const bookingId = req.params.id;
    
    // Mock implementation - in a real app, this would fetch from a database
    const booking = {
        id: parseInt(bookingId),
        service: 'House Cleaning',
        date: '2023-09-20',
        time: '10:00 AM',
        status: 'pending',
        name: 'John Doe',
        email: 'john@example.com',
        phone: '(555) 123-4567',
        address: '123 Main St, City, State 12345',
        confirmationNumber: `BK${Date.now()}`
    };

    if (!booking) {
        return res.status(404).json({
            success: false,
            message: 'Booking not found'
        });
    }

    res.json({
        success: true,
        booking
    });
});

// Update booking status
router.patch('/:id/status', (req, res) => {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'completed', 'cancelled'];
    
    if (!validStatuses.includes(status)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid status'
        });
    }

    // Mock implementation - in a real app, this would update a database
    const booking = {
        id: parseInt(req.params.id),
        status: status,
        updatedAt: new Date()
    };

    res.json({
        success: true,
        message: 'Booking status updated successfully',
        booking
    });
});

// Cancel booking
router.post('/:id/cancel', (req, res) => {
    const bookingId = req.params.id;
    const { reason } = req.body;

    // Mock implementation - in a real app, this would update a database
    const booking = {
        id: parseInt(bookingId),
        status: 'cancelled',
        cancellationReason: reason,
        cancelledAt: new Date()
    };

    res.json({
        success: true,
        message: 'Booking cancelled successfully',
        booking
    });
});

module.exports = router;