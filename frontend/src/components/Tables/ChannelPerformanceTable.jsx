import React from 'react';

const ChannelPerformanceTable = ({ data }) => {
    return (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-200">
                <h3 className="text-lg font-semibold text-slate-800">Platform Performance</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-500 font-medium">
                        <tr>
                            <th className="px-6 py-4">Platform</th>
                            <th className="px-6 py-4 text-right">Leads</th>
                            <th className="px-6 py-4 text-right">Spend</th>
                            <th className="px-6 py-4 text-right">CPL</th>
                            <th className="px-6 py-4 text-right">Impressions</th>
                            <th className="px-6 py-4 text-right">Clicks</th>
                            <th className="px-6 py-4 text-right">CTR</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {data.map((row, index) => (
                            <tr key={index} className="hover:bg-slate-50 transition-colors cursor-pointer">
                                <td className="px-6 py-4 font-medium text-slate-900">{row.platform}</td>
                                <td className="px-6 py-4 text-right font-medium">{row.leads}</td>
                                <td className="px-6 py-4 text-right text-slate-600">${row.spend.toLocaleString()}</td>
                                <td className="px-6 py-4 text-right text-slate-600">${row.cpl.toFixed(2)}</td>
                                <td className="px-6 py-4 text-right text-slate-600">{row.impressions.toLocaleString()}</td>
                                <td className="px-6 py-4 text-right text-slate-600">{row.clicks.toLocaleString()}</td>
                                <td className="px-6 py-4 text-right text-slate-600">{row.ctr}%</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ChannelPerformanceTable;
