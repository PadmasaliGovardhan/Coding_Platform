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
    const form = document.getElementById('login-form');
    const msgBox = document.getElementById('login-messages');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        msgBox.className = 'mb-3 small';
        msgBox.textContent = 'Logging in...';

        const payload = {
            username: document.getElementById('username').value.trim(),
            password: document.getElementById('password').value
        };

        try {
            const response = await fetch('/user/login/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': getCookie('csrftoken'),
                },
                body: JSON.stringify(payload),
            });

            const data = await response.json();

            if (response.ok) {
                // store JWT tokens returned by your API
                localStorage.setItem('access_token', data.access);
                localStorage.setItem('refresh_token', data.refresh);

                msgBox.className = 'mb-3 small text-success';
                msgBox.textContent = 'Login successful! Redirecting...';

                setTimeout(() => {
                    window.location.href = '/profile/';
                }, 800);
            } else {
                msgBox.className = 'mb-3 small text-danger';
                msgBox.textContent = data.detail || 'Invalid credentials.';
            }
        } catch (error) {
            console.error(error);
            msgBox.className = 'mb-3 small text-danger';
            msgBox.textContent = 'Network error. Please try again.';
        }
    });
});
