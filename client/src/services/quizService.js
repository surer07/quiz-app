const API_BASE_URL = 'http://localhost:5000/quizzes';

const handleResponse = async (response) => {
    if (!response.ok) {
        const errorText = await response.text(); 
        console.error("Server Response Error:", errorText);
        throw new Error(`Request failed with status ${response.status}`);
    }
    return response.json();
};

export const quizService = {
    _getToken() {
        return localStorage.getItem('accessToken');
    },
    async getQuizzes() {
        const response = await fetch(`${API_BASE_URL}/`, {
            headers: {
                'Authorization': `Bearer ${this._getToken()}`
            }
        });
        return handleResponse(response);
    },

    /**
     * Get specific options for a quiz ID
     * @param {string|number} quizId 
     */
    async getQuizOptions(quizId) {
        const response = await fetch(`${API_BASE_URL}/${quizId}/options`, {
            headers: {
                'Authorization': `Bearer ${this._getToken()}`
            }
        });
        return handleResponse(response);
    },

    async submitAnswer(quizId, optionId) {
        // Match the backend route: /submit/:id
        const response = await fetch(`${API_BASE_URL}/submit/${optionId}`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${this._getToken()}`,
                'Content-Type': 'application/json'
            }
        });
        return handleResponse(response);
    },

    /**
     * Get progress for a specific user
     * @param {string|number} userId 
     */
    async getUserProgress(userId) {
        const response = await fetch(`${API_BASE_URL}/progress/${userId}`, {
            headers: {
                'Authorization': `Bearer ${this._getToken()}`
            }
        });
        return handleResponse(response);
    }
};