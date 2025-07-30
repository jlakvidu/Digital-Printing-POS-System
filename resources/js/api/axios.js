import axios from 'axios';

const token = localStorage.getItem('token');

export const connection = axios.create({
    baseURL: '',
    headers: {
        'Accept': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` })
    }
});

// Optionally, update token on each request if it changes
connection.interceptors.request.use(
    (config) => {
        const newToken = localStorage.getItem('token');
        if (newToken) {
            config.headers['Authorization'] = `Bearer ${newToken}`;
        }
        // Debug: log outgoing request
        console.log('[Axios Request]', config.url, config.headers['Authorization']);
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Modified response interceptor to only clear storage on 401
connection.interceptors.response.use(
    (response) => {
        // Debug: log response status
        console.log('[Axios Response]', response.status, response.config.url);
        return response;
    },
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        }
        // Debug: log error status
        console.log('[Axios Error]', error.response?.status, error.config?.url);
        return Promise.reject(error);
    }
);

// Password Reset endpoints
export const passwordResetApi = {
    sendResetEmail: (email) => connection.post('/forgot-password', { email }),
    resetPassword: (data) => connection.post('/reset-password', data),
};

// Return Item endpoints
export const returnItemApi = {
    getAll: () => connection.get('/return'),
    getById: (id) => connection.get(`/return/${id}`),
    export: (format, ids) => connection.post('/return/export', { format, ids }),
};
