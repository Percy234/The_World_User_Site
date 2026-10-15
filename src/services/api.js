import axios from 'axios';

const API_BASE_URL = 'https://the-earth-server.onrender.com';

const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
});

export const TAXONOMY_LEVELS = [
    { key: 'kingdoms', name: 'Giới', englishName: 'Kingdom' },
    { key: 'phylums', name: 'Ngành', englishName: 'Phylum' },
    { key: 'classes', name: 'Lớp', englishName: 'Class' },
    { key: 'orders', name: 'Bộ', englishName: 'Order' },
    { key: 'families', name: 'Họ', englishName: 'Family' },
    { key: 'genuses', name: 'Chi', englishName: 'Genus' },
    { key: 'species', name: 'Loài', englishName: 'Species' },
];

export const CELL_TYPES = {
    P: 'Nhân sơ',
    E: 'Nhân thực',
    B: 'Cả hai',
};

export const NUTRITION_MODES = {
    A: 'Tự dưỡng',
    H: 'Dị dưỡng',
    M: 'Hỗn hợp',
};

export const REPRODUCTION_TYPES = {
    A: 'Vô tính',
    S: 'Hữu tính',
    B: 'Cả hai',
};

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
