import React, { useEffect, useState } from 'react';
import ChannelPerformanceTable from '../components/Tables/ChannelPerformanceTable';
import PlatformBarChart from '../components/Charts/PlatformBarChart';
import { fetchChannelPerformance } from '../services/api';

const ChannelPerformance = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const result = await fetchChannelPerformance();
                setData(result);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    if (loading) return <div>Loading...</div>;
    if (!data) return <div>Error loading data</div>;

    // Transform data for chart if needed, or use as is if compatible
    const chartData = data.map(item => ({
        platform: item.platform,
        leads: item.leads,
        spend: item.spend
    }));

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <PlatformBarChart data={chartData} />
                {/* Could add another chart here for Spend or CPL comparison */}
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-center text-slate-400">
                    Additional Chart Placeholder (e.g., CPL by Platform)
                </div>
            </div>

            <ChannelPerformanceTable data={data} />
        </div>
    );
};

export default ChannelPerformance;
