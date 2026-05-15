const API_BASE_URL = 'http://localhost:5000';

async function handleResponse(response) {
    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: response.statusText }));
        throw new Error(error.message || 'API Request failed');
    }
    return response.json();
}

export const adminService = {
    _getToken() {
        return localStorage.getItem('accessToken');
    },

    /**
     * Create a new quiz with options
     * @param {Object} quizData - { problem: string, options: [{ option_text: string, is_correct: boolean }] }
     */
    async createQuiz(quizData) {
        const response = await fetch(`${API_BASE_URL}/quizzes`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${this._getToken()}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(quizData)
        });
        return handleResponse(response);
    },
    async getUsersProgress() {
        const response = await fetch(`${API_BASE_URL}/completions`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${this._getToken()}`
            }
        });
        return handleResponse(response);
    }
};