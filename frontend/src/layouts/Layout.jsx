import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

const Layout = () => {
    const location = useLocation();

    const getPageTitle = (pathname) => {
        switch (pathname) {
            case '/': return 'Dashboard Overview';
            case '/channel-performance': return 'Channel Performance';
            case '/leads-detail': return 'Leads Detail';
            case '/settings': return 'Settings';
            default: return 'Dashboard';
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
            <Sidebar />
            <div className="ml-64 min-h-screen flex flex-col">
                <Header title={getPageTitle(location.pathname)} />
                <main className="flex-1 p-8 overflow-y-auto">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Layout;
