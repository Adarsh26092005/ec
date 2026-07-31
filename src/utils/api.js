import axios from 'axios';

const BACKEND_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
    baseURL: `${BACKEND_URL}/api`,
    timeout: 120000
});

export const uploadSingle = async (file) => {
    const formData = new FormData();
    formData.append('manuscript', file);
    const res = await api.post('/upload/single', formData);
    return res.data;
};

export const uploadMultiple = async (files) => {
    const formData = new FormData();
    files.forEach(f => formData.append('manuscripts', f));
    const res = await api.post('/upload/multiple', formData);
    return res.data;
};

export const formatSingle = async (fileId, originalName, template, options = {}) => {
    const res = await api.post('/format', { fileId, originalName, template, options });
    return res.data;
};

export const formatBatch = async (files, template, options = {}) => {
    const res = await api.post('/batch', { files, template, options });
    return res.data;
};

export const getHistory = async () => {
    const res = await api.get('/history');
    return res.data;
};

export const clearHistory = async () => {
    const res = await api.delete('/history');
    return res.data;
};

export const getDownloadUrl = (filename) => `${BACKEND_URL}/api/download/${filename}`;
export const getZipUrl = (filename) => `${BACKEND_URL}/api/download-zip/${filename}`;

export const sendBatchEmail = async (email, results, template) => {
    const res = await api.post('/email', { email, results, template });
    return res.data;
};