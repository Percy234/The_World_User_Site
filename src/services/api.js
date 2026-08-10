import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
});

export const TAXONOMY_LEVELS = [
    { key: 'kingdoms', name: 'Giới', englishName: 'Kingdom', color: 'purple' },
    { key: 'phylums', name: 'Ngành', englishName: 'Phylum', color: 'green' },
    { key: 'classes', name: 'Lớp', englishName: 'Class', color: 'blue' },
    { key: 'orders', name: 'Bộ', englishName: 'Order', color: 'orange' },
    { key: 'families', name: 'Họ', englishName: 'Family', color: 'red' },
    { key: 'genuses', name: 'Chi', englishName: 'Genus', color: 'teal' },
    { key: 'species', name: 'Loài', englishName: 'Species', color: 'cyan' },
];

export const fetchTaxonomyList = async (endpoint) => {
    try {
        const response = await api.get(`/${endpoint}`);
        return response.data?.data || [];
    } catch (error) {
        console.error(`Error fetching taxonomy endpoint /${endpoint}:`, error);
        throw error;
    }
};

export default api;
