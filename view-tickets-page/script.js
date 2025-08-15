document.addEventListener('DOMContentLoaded', () => {
    // Mock event ID from URL (replace with real parsing, e.g., new URLSearchParams(window.location.search).get('id'))
    const eventId = 1;
    let ticketCount = 150; // Initial value; replace with backend data

    // Update ticket count display
    const ticketCountElement = document.getElementById('ticket-count');
    ticketCountElement.textContent = ticketCount;

    // Simulate real-time updates (e.g., every 5 seconds)
    setInterval(() => {
        const randomChange = Math.floor(Math.random() * 3) - 1; // -1, 0, or 1
        if (ticketCount > 0 && randomChange < 0) {
            ticketCount += randomChange;
            ticketCountElement.textContent = ticketCount;
            if (ticketCount === 0) {
                alert('This event is now sold out!');
                document.getElementById('book-btn').disabled = true;
            }
        }
    }, 5000);

    // Handle booking button click
    document.getElementById('book-btn').addEventListener('click', () => {
        if (ticketCount > 0) {
            // Navigate to booking page (replace with real route)
            window.location.href = `/book/${eventId}`;
        } else {
            alert('No tickets available to book.');
        }
    });

    // Basic validation (ensure tickets available before booking)
    if (ticketCount <= 0) {
        document.getElementById('book-btn').disabled = true;
    }
});