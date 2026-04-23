import React from 'react';
import { Landmark, ShieldCheck, Zap } from 'lucide-react';

const Dashboard = () => {
    return (
        <div style={{ 
            height: '100%', 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'center', 
            alignItems: 'center',
            backgroundColor: 'transparent'
        }}>
            <h1 style={{ 
                fontSize: '15px', 
                fontWeight: '700', 
                color: '#333', 
                marginBottom: '12px'
            }}>
                Welcome to NSDL
            </h1>
            
            <p style={{ 
                fontSize: '12px', 
                color: '#666', 
                fontWeight: '400'
            }}>
                Banking made easy - JUST IN A JIFFY -
            </p>
        </div>
    );
};

export default Dashboard;
