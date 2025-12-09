function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let cookie of cookies) {
            cookie = cookie.trim();
            if (cookie.startsWith(name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('signup-form');
    const msgBox = document.getElementById('signup-messages');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        msgBox.className = 'mb-3 small';
        msgBox.textContent = 'Creating account...';

        const payload = {
            username: document.getElementById('username').value.trim(),
            email: document.getElementById('email').value.trim(),
            password: document.getElementById('password').value
        };

        try {
            const response = await fetch('/user/signup/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': getCookie('csrftoken'),
                },
                body: JSON.stringify(payload),
            });

            const data = await response.json();

            if (response.ok) {
                msgBox.className = 'mb-3 small text-success';
                msgBox.textContent = 'Account created! Redirecting to login...';

                // you can ignore tokens here or store them if your signup returns them
                setTimeout(() => {
                    window.location.href = '/login/';
                }, 1500);
            } else {
                msgBox.className = 'mb-3 small text-danger';
                msgBox.textContent = data.detail || JSON.stringify(data);
            }
        } catch (error) {
            console.error(error);
            msgBox.className = 'mb-3 small text-danger';
            msgBox.textContent = 'Network error. Please try again.';
        }
    });
});
