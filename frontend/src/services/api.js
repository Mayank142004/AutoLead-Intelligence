const API_BASE_URL = 'http://localhost:5000/api';

export const fetchDashboardOverview = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/dashboard-overview`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching dashboard overview:', error);
        throw error;
    }
};

export const fetchChannelPerformance = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/channel-performance`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching channel performance:', error);
        throw error;
    }
};

export const fetchLeads = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/leads`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching leads:', error);
        throw error;
    }
};
