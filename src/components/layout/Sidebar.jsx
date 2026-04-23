import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Gauge, UserCog, UserPlus, FileText, History, ChevronDown, ChevronRight } from 'lucide-react';
import nsdlLogo from '../../assets/nsdl-logo.png';

const Sidebar = ({ isOpen }) => {
    const [userMgmtOpen, setUserMgmtOpen] = useState(false);

    // Provide a wider sidebar width to match the design
    const sidebarWidth = isOpen ? '280px' : '0px';

    const navLinkStyle = (isActive) => ({
        padding: '16px 24px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        textDecoration: 'none',
        color: isActive ? '#8C0B14' : '#4b5563',
        fontWeight: isActive ? '600' : '500',
        backgroundColor: isActive ? '#fceded' : 'transparent',
        fontSize: '15px',
        whiteSpace: 'nowrap',
        cursor: 'pointer',
        borderRight: isActive ? '4px solid #8C0B14' : '4px solid transparent'
    });

    return (
        <aside style={{
            width: sidebarWidth,
            minWidth: sidebarWidth,
            backgroundColor: '#ffffff',
            borderRight: '1px solid #ebebeb',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            transition: 'width 0.25s ease, min-width 0.25s ease',
            flexShrink: 0
        }}>
            {/* ── Logo Container (no bottom border, matching Header height visually) ── */}
            <div style={{
                height: '80px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 16px',
                flexShrink: 0,
                backgroundColor: '#ffffff'
            }}>
                <NavLink to="/dashboard" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
                    <img
                        src={nsdlLogo}
                        alt="NSDL Payments Bank"
                        style={{ height: '52px', width: 'auto', objectFit: 'contain', cursor: 'pointer' }}
                    />
                </NavLink>
            </div>

            <div style={{ paddingTop: '8px', flex: 1, overflowY: 'auto' }}>
                {/* ── Dashboard (standalone, above Widgets section) ── */}
                <NavLink
                    to="/dashboard"
                    style={({ isActive }) => navLinkStyle(isActive)}
                >
                    <Gauge size={18} strokeWidth={1.5} />
                    <span>Dashboard</span>
                </NavLink>

                {/* ── Widgets section label ── */}
                <div style={{
                    padding: '24px 24px 8px 24px',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#9ca3af',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                }}>
                    Widgets
                </div>

                {/* ── User Management (collapsible) ── */}
                <div
                    onClick={() => setUserMgmtOpen(!userMgmtOpen)}
                    style={{ ...navLinkStyle(false), justifyContent: 'space-between' }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <UserCog size={18} strokeWidth={1.5} />
                        <span>User Management</span>
                    </div>
                    {userMgmtOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </div>

                {userMgmtOpen && (
                    <div style={{ backgroundColor: '#fafafa', borderTop: '1px solid #f0f0f0', borderBottom: '1px solid #f0f0f0' }}>
                        <NavLink
                            to="/user-management/user-request"
                            style={({ isActive }) => ({
                                padding: '12px 16px 12px 48px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                textDecoration: 'none',
                                color: isActive ? '#8C0B14' : '#666',
                                backgroundColor: isActive ? '#fceded' : 'transparent',
                                fontWeight: isActive ? '600' : 'normal',
                                fontSize: '14px',
                                whiteSpace: 'nowrap',
                                borderRight: isActive ? '4px solid #8C0B14' : '4px solid transparent'
                            })}
                        >
                            <span>User Request</span>
                        </NavLink>
                        <NavLink
                            to="/user-management/user-list-report"
                            style={({ isActive }) => ({
                                padding: '12px 16px 12px 48px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                textDecoration: 'none',
                                color: isActive ? '#8C0B14' : '#666',
                                backgroundColor: isActive ? '#fceded' : 'transparent',
                                fontWeight: isActive ? '600' : 'normal',
                                fontSize: '14px',
                                whiteSpace: 'nowrap',
                                borderRight: isActive ? '4px solid #8C0B14' : '4px solid transparent'
                            })}
                        >
                            <span>User List Report</span>
                        </NavLink>
                    </div>
                )}

                {/* ── Audit Trail ── */}
                <NavLink
                    to="/audit"
                    style={({ isActive }) => navLinkStyle(isActive)}
                >
                    <FileText size={17} />
                    <span>Audit Trail</span>
                </NavLink>
            </div>
        </aside>
    );
};

export default Sidebar;
