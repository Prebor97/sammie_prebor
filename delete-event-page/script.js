document.getElementById('delete-form').addEventListener('submit', function(event) {
    if (!confirm('Are you absolutely sure you want to delete this event?')) {
        event.preventDefault();
    }
});