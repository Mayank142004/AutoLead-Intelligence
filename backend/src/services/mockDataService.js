// Mock Data Service for AutoLead Intelligence Dashboard

const getDashboardOverview = () => {
    return {
        kpi: {
            totalLeads: 240,
            totalSpend: 4600,
            cpl: 19.17,
            impressions: 150000,
            clicks: 3500,
            ctr: 2.33,
            roi: 320 // Phase II but good to have structure
        },
        trends: {
            dates: ['2023-10-01', '2023-10-02', '2023-10-03', '2023-10-04', '2023-10-05', '2023-10-06', '2023-10-07'],
            leads: [20, 25, 30, 22, 28, 35, 40],
            spend: [300, 350, 400, 320, 380, 450, 500]
        },
        platformBreakdown: [
            { platform: 'Facebook', leads: 144, spend: 2000 },
            { platform: 'Google', leads: 72, spend: 1800 },
            { platform: 'TikTok', leads: 24, spend: 800 }
        ],
        topCampaigns: [
            { id: 1, name: 'Fall Sale - FB', platform: 'Facebook', leads: 50, spend: 600, cpl: 12.00, ctr: 2.5 },
            { id: 2, name: 'Search - SUV', platform: 'Google', leads: 40, spend: 800, cpl: 20.00, ctr: 3.1 },
            { id: 3, name: 'Viral Video', platform: 'TikTok', leads: 20, spend: 400, cpl: 20.00, ctr: 1.8 }
        ]
    };
};

const getChannelPerformance = () => {
    return [
        { platform: 'Facebook', leads: 144, spend: 2000, cpl: 13.88, impressions: 80000, clicks: 2000, ctr: 2.5 },
        { platform: 'Google', leads: 72, spend: 1800, cpl: 25.00, impressions: 50000, clicks: 1200, ctr: 2.4 },
        { platform: 'TikTok', leads: 24, spend: 800, cpl: 33.33, impressions: 20000, clicks: 300, ctr: 1.5 },
        { platform: 'LinkedIn', leads: 0, spend: 0, cpl: 0, impressions: 0, clicks: 0, ctr: 0 }
    ];
};

const getLeads = () => {
    return [
        { id: 1, date: '2023-10-07T10:00:00', platform: 'Facebook', campaign: 'Fall Sale - FB', source: 'Lead Form', type: 'Form Fill' },
        { id: 2, date: '2023-10-07T11:30:00', platform: 'Google', campaign: 'Search - SUV', source: 'Website', type: 'Call' },
        { id: 3, date: '2023-10-06T14:15:00', platform: 'TikTok', campaign: 'Viral Video', source: 'Lead Form', type: 'Form Fill' },
        // Add more mock leads as needed
    ];
};

module.exports = {
    getDashboardOverview,
    getChannelPerformance,
    getLeads
};
