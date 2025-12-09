document.addEventListener('DOMContentLoaded', async () => {
    const statusEl = document.getElementById('profile-status');
    const contentEl = document.getElementById('profile-content');
    const logoutBtn = document.getElementById('logout-btn');

    const accessToken = localStorage.getItem('access_token');

    if (!accessToken) {
        statusEl.textContent = 'You are not logged in. Redirecting to login...';
        setTimeout(() => window.location.href = '/login/', 1000);
        return;
    }

    try {
        const response = await fetch('/user/profile/', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Accept': 'application/json',
            }
        });

        if (response.status === 401) {
            statusEl.textContent = 'Session expired. Redirecting to login...';
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            setTimeout(() => window.location.href = '/login/', 1000);
            return;
        }

        const data = await response.json();
        statusEl.textContent = 'You are logged in.';
        contentEl.innerHTML = `
            <p><strong>Username:</strong> ${data.username}</p>
            <p><strong>Email:</strong> ${data.email || '—'}</p>
        `;
    } catch (error) {
        console.error(error);
        statusEl.textContent = 'Error loading profile.';
    }

    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login/';
    });
});
