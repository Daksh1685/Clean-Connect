// Handle booking form submission
document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('bookingForm');
    const dateInput = document.getElementById('date');
    const timeSelect = document.getElementById('time');
    const serviceSelect = document.getElementById('service');

    if (bookingForm) {
        // Set minimum date to today
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const formattedTomorrow = tomorrow.toISOString().split('T')[0];
        dateInput.min = formattedTomorrow;

        // Load available time slots when date changes
        dateInput.addEventListener('change', async () => {
            const date = dateInput.value;
            const service = serviceSelect.value;

            try {
                const response = await fetch(`/api/bookings/available-slots?date=${date}&service=${service}`);
                const data = await response.json();

                if (data.success) {
                    // Clear existing options
                    timeSelect.innerHTML = '<option value="">Select time</option>';

                    // Add available time slots
                    data.availableSlots.forEach(slot => {
                        const option = document.createElement('option');
                        option.value = slot;
                        option.textContent = slot.replace(':00', '') + ':00';
                        timeSelect.appendChild(option);
                    });
                }
            } catch (error) {
                console.error('Error fetching time slots:', error);
            }
        });

        // Handle form submission
        bookingForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitButton = bookingForm.querySelector('button[type="submit"]');
            submitButton.disabled = true;
            submitButton.classList.add('loading');

            // Gather form data
            const formData = new FormData(bookingForm);
            const bookingData = Object.fromEntries(formData.entries());

            try {
                const response = await fetch('/api/bookings', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(bookingData)
                });

                const data = await response.json();

                if (data.success) {
                    // Show success message
                    showBookingConfirmation(data);
                    bookingForm.reset();
                } else {
                    // Show validation errors
                    showErrors(data.errors);
                }
            } catch (error) {
                console.error('Error submitting booking:', error);
                showErrors(['Something went wrong. Please try again later.']);
            } finally {
                submitButton.disabled = false;
                submitButton.classList.remove('loading');
            }
        });
    }
});

// Show booking confirmation
function showBookingConfirmation(data) {
    const mainContent = document.querySelector('.booking-form');
    const confirmationHtml = `
        <div class="confirmation-message">
            <h2>Booking Confirmed!</h2>
            <p class="success-message">${data.message}</p>
            
            <div class="booking-details">
                <h3>Booking Details</h3>
                <p><strong>Confirmation Number:</strong> ${data.booking.confirmationNumber}</p>
                <p><strong>Service:</strong> ${data.booking.service}</p>
                <p><strong>Date:</strong> ${data.booking.date}</p>
                <p><strong>Time:</strong> ${data.booking.time}</p>
            </div>

            <div class="next-steps">
                <h3>Next Steps</h3>
                <ul>
                    ${data.nextSteps.map(step => `<li>${step}</li>`).join('')}
                </ul>
            </div>

            <div class="confirmation-actions">
                <a href="/services" class="button">Book Another Service</a>
                <a href="/" class="button secondary">Return Home</a>
            </div>
        </div>
    `;

    mainContent.innerHTML = confirmationHtml;
}

// Show validation errors
function showErrors(errors) {
    const errorContainer = document.querySelector('.error-messages') || 
        createErrorContainer();
    
    errorContainer.innerHTML = `
        <ul>
            ${errors.map(error => `<li>${error}</li>`).join('')}
        </ul>
    `;
}

// Create error container if it doesn't exist
function createErrorContainer() {
    const container = document.createElement('div');
    container.className = 'error-messages';
    const form = document.getElementById('bookingForm');
    form.insertBefore(container, form.firstChild);
    return container;
}