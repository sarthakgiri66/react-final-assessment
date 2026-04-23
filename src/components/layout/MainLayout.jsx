import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';

const MainLayout = () => {
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const getPageTitle = () => {
        const path = location.pathname;
        if (path === '/dashboard') return 'Dashboard';
        if (path === '/wallet-adjustment') return 'Wallet Adjustment';
        if (path === '/user-management/create-cbc') return 'Create CBC User';
        if (path === '/user-management/user-request') return 'User Request';
        if (path === '/audit') return 'Audit Trail';
        return 'NSDL Portal';
    };

    return (
        <div style={{ display: 'flex', height: '100vh', width: '100vw', margin: 0, padding: 0, backgroundColor: '#f5f6f8' }}>
            <Sidebar isOpen={sidebarOpen} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
                <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
                    {/* Page Title */}
                    <div style={{ padding: '24px 24px 0 24px' }}>
                        <h2 style={{ margin: 0, fontSize: '20px', fontWeight: '700', color: '#333' }}>
                            {getPageTitle()}
                        </h2>
                    </div>
                    {/* Page Content */}
                    <div style={{ flex: 1, padding: '16px 24px 24px 24px' }}>
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
