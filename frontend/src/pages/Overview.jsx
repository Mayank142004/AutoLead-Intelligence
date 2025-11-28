import React, { useEffect, useState } from 'react';
import { Users, DollarSign, MousePointer, Eye, Activity, Percent } from 'lucide-react';
import KPICard from '../components/KPICard';
import OverviewLineChart from '../components/Charts/OverviewLineChart';
import PlatformBarChart from '../components/Charts/PlatformBarChart';
import TopCampaignsTable from '../components/Tables/TopCampaignsTable';
import { fetchDashboardOverview } from '../services/api';

const Overview = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                const result = await fetchDashboardOverview();
                setData(result);
            } catch (err) {
                setError('Failed to load dashboard data');
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-200">
                {error}
            </div>
        );
    }

    if (!data) return null;

    return (
        <div className="space-y-8 pb-8">
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <KPICard
                    title="Total Leads"
                    value={data.kpi.totalLeads}
                    icon={Users}
                    change={12}
                    trend="up"
                />
                <KPICard
                    title="Total Ad Spend"
                    value={data.kpi.totalSpend}
                    prefix="$"
                    icon={DollarSign}
                    change={5}
                    trend="up"
                />
                <KPICard
                    title="Cost Per Lead (CPL)"
                    value={data.kpi.cpl}
                    prefix="$"
                    icon={Activity}
                    change={2.5}
                    trend="down"
                />
                <KPICard
                    title="Total Impressions"
                    value={data.kpi.impressions}
                    icon={Eye}
                    change={8}
                    trend="up"
                />
                <KPICard
                    title="Total Clicks"
                    value={data.kpi.clicks}
                    icon={MousePointer}
                    change={15}
                    trend="up"
                />
                <KPICard
                    title="Click Through Rate"
                    value={data.kpi.ctr}
                    suffix="%"
                    icon={Percent}
                    change={0.5}
                    trend="up"
                />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <OverviewLineChart data={data.trends} />
                </div>
                <div>
                    <PlatformBarChart data={data.platformBreakdown} />
                </div>
            </div>

            {/* Top Campaigns Table */}
            <TopCampaignsTable campaigns={data.topCampaigns} />
        </div>
    );
};

export default Overview;
