document.addEventListener('DOMContentLoaded', () => {
    // Mock data (replace with backend response or previous step data)
    const bookingData = {
        eventName: 'Concert Night',
        eventDate: '2025-09-01',
        eventVenue: 'City Hall',
        ticketQuantity: 1,
        bookingId: 'BK123456'
    };

    // Populate details
    document.getElementById('event-name').textContent = bookingData.eventName;
    document.getElementById('event-date').textContent = bookingData.eventDate;
    document.getElementById('event-venue').textContent = bookingData.eventVenue;
    document.getElementById('ticket-quantity').textContent = bookingData.ticketQuantity;
    document.getElementById('booking-id').textContent = bookingData.bookingId;

    // Optional: Redirect from payment step (simulate navigation)
    // In real app, this would come after a successful /payments response
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('bookingId')) {
        // Populate with actual data from backend
        fetch(`/bookings/${urlParams.get('bookingId')}`)
            .then(response => response.json())
            .then(data => {
                document.getElementById('event-name').textContent = data.eventName;
                document.getElementById('event-date').textContent = data.eventDate;
                document.getElementById('event-venue').textContent = data.eventVenue;
                document.getElementById('ticket-quantity').textContent = data.ticketQuantity;
                document.getElementById('booking-id').textContent = data.bookingId;
            })
            .catch(error => console.error('Error fetching booking:', error));
    }
});