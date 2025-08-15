document.getElementById('login-form').addEventListener('submit', function(event) {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!email || !password) {
        event.preventDefault();
        alert('Please fill in both email and password fields.');
    }
});