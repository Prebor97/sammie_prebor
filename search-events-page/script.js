document.getElementById('search-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission for now

    const name = document.getElementById('name').value.trim();
    const date = document.getElementById('date').value;
    const venue = document.getElementById('venue').value.trim();

    // Basic validation
    if ((name || date || venue) && !confirm('Search with these criteria?')) {
        return; // Cancel if user declines
    }

    // Mock backend call (replace with Fetch API in real app)
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '<h4>Search Results</h4>';
    if (name || date || venue) {
        resultsDiv.innerHTML += '<p class="text-success">Found events matching your criteria!</p><ul><li>Event: Concert Night, Date: 2025-09-01, Venue: City Hall, Tickets: 150</li></ul>';
    } else {
        resultsDiv.innerHTML += '<p class="text-warning">Please enter at least one criterion to search.</p>';
    }
});

// Optional: Clear results on input change
document.querySelectorAll('#name, #date, #venue').forEach(input => {
    input.addEventListener('input', () => {
        document.getElementById('results').innerHTML = '<h4>Search Results</h4><p class="text-muted">Results will appear here after searching.</p>';
    });
});