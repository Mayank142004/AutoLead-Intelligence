import React, { useEffect, useState } from 'react';
import LeadsTable from '../components/Tables/LeadsTable';
import { fetchLeads } from '../services/api';

const LeadsDetail = () => {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const result = await fetchLeads();
                setLeads(result);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    if (loading) return <div>Loading...</div>;

    return (
        <div className="space-y-8">
            <LeadsTable leads={leads} />
        </div>
    );
};

export default LeadsDetail;
