import api from './api';

export const authService = {
    login: async (email, password) => {
        const response = await api.post('/auth/login', new URLSearchParams({ username: email, password }));
        return response.data;
    },
    signup: async (userData) => {
        const response = await api.post('/auth/signup', userData);
        return response.data;
    },
    getCurrentUser: async () => {
        const response = await api.get('/auth/me');
        return response.data;
    }
};

export const resumeService = {
    analyze: async (formData) => {
        const response = await api.post('/resume/analyze', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },
    getHistory: async () => {
        const response = await api.get('/resume/history');
        return response.data;
    }
};

export const interviewService = {
    getQuestions: async (role, level) => {
        const response = await api.post('/interview/questions', { role, level });
        return response.data;
    },
    evaluate: async (evaluationData) => {
        const response = await api.post('/interview/evaluate', evaluationData);
        return response.data;
    },
    getHistory: async () => {
        const response = await api.get('/interview/history');
        return response.data;
    }
};
