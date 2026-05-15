const API_BASE_URL = 'http://localhost:4000';

async function handleResponse(response) {
    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: response.statusText }));
        throw new Error(error.message || 'API Request failed');
    }
    if (response.status === 204) return null;
    return response.json();
}

export const userService = {
    _getToken() {
        return localStorage.getItem('accessToken');
    },
    async register(username, email, password, role = 'user') {
        const response = await fetch(`${API_BASE_URL}/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password, role })
        });
        return handleResponse(response);
    },
    async login(email, password) {
        const response = await fetch(`${API_BASE_URL}/users/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await handleResponse(response);
        if (data.accessToken) {
            localStorage.setItem('accessToken', data.accessToken);
            localStorage.setItem('role', data.role);
        }
        return data;
    },
    async logout() {
        const response = await fetch(`${API_BASE_URL}/users/logout`, {
            method: 'DELETE'
        });
        localStorage.removeItem('accessToken');
        localStorage.removeItem('userRole');
        return handleResponse(response);
    },
    async refreshAccessToken() {
        const response = await fetch(`${API_BASE_URL}/users/token`, {
            method: 'POST'
        });
        const data = await handleResponse(response);
        
        if (data.accessToken) {
            localStorage.setItem('accessToken', data.accessToken);
        }
        return data;
    },
    async getUserStats() {
        const response = await fetch(`${API_BASE_URL}/stats`, {
            headers: { 'Authorization': `Bearer ${this._getToken()}` }
        });
        return handleResponse(response);
    },
    async updateUserStats(hpChange, xpChange) {
        const response = await fetch(`${API_BASE_URL}/stats`, {
            method: 'POST',
            headers: { 
                'Authorization': `Bearer ${this._getToken()}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ hpChange, xpChange })
        });
        return handleResponse(response);
    },
    async getAllUsers() {
        const response = await fetch(`${API_BASE_URL}/users`, {
            headers: { 'Authorization': `Bearer ${this._getToken()}` }
        });
        return handleResponse(response);
    },
    async getLeaderboard() {
        const response = await fetch(`${API_BASE_URL}/leaderboard`, {
            headers: { 'Authorization': `Bearer ${this._getToken()}` }
        });
        return handleResponse(response);
    }
};