import React from 'react';

const LeadsTable = ({ leads }) => {
    return (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-200 flex justify-between items-center">
                <h3 className="text-lg font-semibold text-slate-800">Leads Detail</h3>
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Search leads..."
                        className="px-3 py-1.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {/* Add more filters here */}
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-500 font-medium">
                        <tr>
                            <th className="px-6 py-4">Date & Time</th>
                            <th className="px-6 py-4">Platform</th>
                            <th className="px-6 py-4">Campaign</th>
                            <th className="px-6 py-4">Source</th>
                            <th className="px-6 py-4">Type</th>
                            <th className="px-6 py-4">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {leads.map((lead) => (
                            <tr key={lead.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 text-slate-600">
                                    {new Date(lead.date).toLocaleString()}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                    ${lead.platform === 'Facebook' ? 'bg-blue-100 text-blue-800' :
                                            lead.platform === 'Google' ? 'bg-red-100 text-red-800' :
                                                lead.platform === 'TikTok' ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-800'}`}>
                                        {lead.platform}
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-medium text-slate-900">{lead.campaign}</td>
                                <td className="px-6 py-4 text-slate-600">{lead.source}</td>
                                <td className="px-6 py-4 text-slate-600">{lead.type}</td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                        New
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default LeadsTable;
