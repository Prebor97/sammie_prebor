document.addEventListener('DOMContentLoaded', () => {
    const steps = document.querySelectorAll('.step');
    let currentStep = 0;
    const ticketCount = 150; // Mock; replace with backend data
    document.getElementById('ticket-count').textContent = ticketCount;

    // Show current step
    function showStep(step) {
        steps.forEach((s, index) => s.classList.toggle('active', index === step));
    }

    // Step 1: Next to Payment
    document.getElementById('next-step-1').addEventListener('click', () => {
        const quantity = parseInt(document.getElementById('ticket-quantity').value, 10);
        if (quantity > 0 && quantity <= ticketCount) {
            currentStep = 1;
            showStep(currentStep);
        } else {
            alert('Please select a valid number of tickets (max ' + ticketCount + ').');
        }
    });

    // Step 2: Previous or Pay
    document.getElementById('prev-step-2').addEventListener('click', () => {
        currentStep = 0;
        showStep(currentStep);
    });

    document.getElementById('next-step-2').addEventListener('click', () => {
        const cardNumber = document.getElementById('card-number').value.trim();
        const expiryDate = document.getElementById('expiry-date').value;
        const cvv = document.getElementById('cvv').value.trim();

        if (cardNumber && expiryDate && cvv) {
            // Mock payment success (replace with backend call)
            const quantity = parseInt(document.getElementById('ticket-quantity').value, 10);
            currentStep = 2;
            showStep(currentStep);
            document.getElementById('confirmed-tickets').textContent = quantity;
            // In real app, send to /payments and handle response
        } else {
            alert('Please fill in all payment details.');
        }
    });

    // Initialize
    showStep(currentStep);
});