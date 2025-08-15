document.getElementById('event-form').addEventListener('submit', function(event) {
    const name = document.getElementById('name').value.trim();
    const dateInput = document.getElementById('date').value;
    const venue = document.getElementById('venue').value.trim();
    const tickets = parseInt(document.getElementById('tickets').value, 10);

    // Check required fields
    if (!name || !dateInput || !venue || isNaN(tickets) || tickets < 1) {
        event.preventDefault();
        alert('Please fill in all fields correctly. Available tickets must be at least 1.');
        return;
    }

    // Check if date is in the future
    const selectedDate = new Date(dateInput);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time for comparison
    if (selectedDate < today) {
        event.preventDefault();
        alert('Event date must be in the future.');
    }
});