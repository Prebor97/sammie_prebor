document.getElementById('update-form').addEventListener('submit', function(event) {
    const name = document.getElementById('name').value.trim();
    const dateInput = document.getElementById('date').value;
    const venue = document.getElementById('venue').value.trim();
    const tickets = parseInt(document.getElementById('tickets').value, 10);

    if (!name || !dateInput || !venue || isNaN(tickets) || tickets < 0) {
        event.preventDefault();
        alert('Please fill in all fields correctly. Available tickets cannot be negative.');
        return;
    }

    const selectedDate = new Date(dateInput);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
        event.preventDefault();
        alert('Event date must be in the future.');
    }
});