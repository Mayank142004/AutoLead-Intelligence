import React from 'react';

const TopCampaignsTable = ({ campaigns }) => {
    return (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-200">
                <h3 className="text-lg font-semibold text-slate-800">Top Performing Campaigns</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-500 font-medium">
                        <tr>
                            <th className="px-6 py-4">Campaign Name</th>
                            <th className="px-6 py-4">Platform</th>
                            <th className="px-6 py-4 text-right">Leads</th>
                            <th className="px-6 py-4 text-right">Spend</th>
                            <th className="px-6 py-4 text-right">CPL</th>
                            <th className="px-6 py-4 text-right">CTR</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {campaigns.map((campaign) => (
                            <tr key={campaign.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 font-medium text-slate-900">{campaign.name}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                    ${campaign.platform === 'Facebook' ? 'bg-blue-100 text-blue-800' :
                                            campaign.platform === 'Google' ? 'bg-red-100 text-red-800' :
                                                campaign.platform === 'TikTok' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-800'}`}>
                                        {campaign.platform}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right font-medium">{campaign.leads}</td>
                                <td className="px-6 py-4 text-right text-slate-600">${campaign.spend.toLocaleString()}</td>
                                <td className="px-6 py-4 text-right text-slate-600">${campaign.cpl.toFixed(2)}</td>
                                <td className="px-6 py-4 text-right text-slate-600">{campaign.ctr}%</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TopCampaignsTable;
