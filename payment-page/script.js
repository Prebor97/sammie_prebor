document.addEventListener('DOMContentLoaded', () => {
    // Mock booking data (replace with data from ticket selection)
    const bookingData = {
        eventName: 'Concert Night',
        eventDate: '2025-09-01',
        eventVenue: 'City Hall',
        ticketQuantity: 1,
        totalAmount: 10.00 // $10 per ticket
    };

    // Populate summary
    document.getElementById('event-name').textContent = bookingData.eventName;
    document.getElementById('event-date').textContent = bookingData.eventDate;
    document.getElementById('event-venue').textContent = bookingData.eventVenue;
    document.getElementById('ticket-quantity').textContent = bookingData.ticketQuantity;
    document.getElementById('total-amount').textContent = `$${bookingData.totalAmount.toFixed(2)}`;

    // Stripe initialization
    const stripe = Stripe('pk_test_your_publishable_key'); // Replace with your Stripe publishable key
    const elements = stripe.elements();
    const cardElement = elements.create('card');
    cardElement.mount('#card-element');

    const cardErrors = document.getElementById('card-errors');
    cardElement.addEventListener('change', ({ error }) => {
        cardErrors.textContent = error ? error.message : '';
    });

    const paymentForm = document.getElementById('payment-form');
    paymentForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const { token, error } = await stripe.createToken(cardElement);
        if (error) {
            cardErrors.textContent = error.message;
            return;
        }

        // Send token to backend
        try {
            const response = await fetch('/payments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    stripeToken: token.id,
                    ticketQuantity: bookingData.ticketQuantity,
                    amount: bookingData.totalAmount * 100 // Convert to cents
                })
            });

            const data = await response.json();
            if (data.success) {
                alert('Payment successful! Redirecting to confirmation...');
                window.location.href = `/confirmation?bookingId=${data.bookingId}`;
            } else {
                alert('Payment failed: ' + data.error);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred during payment. Please try again.');
        }
    });
});