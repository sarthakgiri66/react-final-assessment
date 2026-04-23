import React, { useState } from 'react';
import { Bell, ChevronDown, User, Key, LogOut, Menu, List } from 'lucide-react';
import nsdlLogo from '../../assets/nsdl-logo.png';
import { useAuth } from '../../contexts/AuthContext';
import ProfileModal from '../modals/ProfileModal';
import LogoutModal from '../modals/LogoutModal';
import ChangePasswordModal from '../modals/ChangePasswordModal';

const Header = ({ onToggleSidebar }) => {
    const { user, logout, dummyProfile } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeModal, setActiveModal] = useState(null);

    const handleLogout = () => {
        logout();
        setActiveModal(null);
    };

    return (
        <header style={{
            display: 'flex',
            height: '60px',
            backgroundColor: '#ffffff',
            color: '#333',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 20px',
            position: 'relative',
            borderBottom: '1px solid #e8e8e8',
            flexShrink: 0,
            zIndex: 10
        }}>
            {/* Left: Hamburger */}
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <div
                    onClick={onToggleSidebar}
                    style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '4px' }}
                >
                    <svg width="24" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="2" y="5" width="20" height="2.5" fill="#333" />
                        <polygon points="2,12 6,8.5 6,15.5" fill="#333" />
                        <rect x="7" y="10.75" width="15" height="2.5" fill="#333" />
                        <rect x="2" y="16.5" width="20" height="2.5" fill="#333" />
                    </svg>
                </div>
            </div>

            {/* Right: Bell + User */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                {/* Bell with red badge */}
                <div style={{ position: 'relative', cursor: 'pointer' }}>
                    <Bell size={20} style={{ color: '#555' }} />
                    <div style={{
                        position: 'absolute',
                        top: '-5px',
                        right: '-5px',
                        backgroundColor: '#dc2626',
                        color: 'white',
                        borderRadius: '50%',
                        width: '15px',
                        height: '15px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '9px',
                        fontWeight: 'bold'
                    }}>1</div>
                </div>

                {/* Profile trigger */}
                <div
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', position: 'relative' }}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <div style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        backgroundColor: '#f0f0f0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid #ddd',
                        flexShrink: 0
                    }}>
                        <User size={16} style={{ color: '#666' }} />
                    </div>
                    <span style={{ fontSize: '14px', fontWeight: '500', color: '#333' }}>
                        {user?.username || 'Stebin Ben'}
                    </span>
                    <ChevronDown size={14} style={{ color: '#666' }} />

                    {/* Dropdown Menu */}
                    {isMenuOpen && (
                        <>
                            <div
                                style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 90 }}
                                onClick={(e) => { e.stopPropagation(); setIsMenuOpen(false); }}
                            />
                            <div style={{
                                position: 'absolute',
                                top: '42px',
                                right: 0,
                                backgroundColor: 'white',
                                color: '#374151',
                                borderRadius: '8px',
                                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                                width: '220px',
                                zIndex: 100,
                                overflow: 'hidden',
                                border: '1px solid #e5e7eb'
                            }}>
                                <div
                                    onClick={() => { setActiveModal('profile'); setIsMenuOpen(false); }}
                                    style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
                                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
                                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                >
                                    <User size={18} />
                                    <span>Profile</span>
                                </div>
                                <hr style={{ margin: 0, border: 'none', borderTop: '1px solid #e5e7eb' }} />
                                <div
                                    onClick={() => { setActiveModal('password'); setIsMenuOpen(false); }}
                                    style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
                                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
                                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                >
                                    <Key size={18} />
                                    <span>Change Password</span>
                                </div>
                                <hr style={{ margin: 0, border: 'none', borderTop: '1px solid #e5e7eb' }} />
                                <div
                                    onClick={() => { setActiveModal('logout'); setIsMenuOpen(false); }}
                                    style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', color: '#dc2626' }}
                                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#fee2e2'}
                                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                >
                                    <LogOut size={18} />
                                    <span>Logout</span>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Modals */}
            <ProfileModal
                isOpen={activeModal === 'profile'}
                onClose={() => setActiveModal(null)}
                profileData={dummyProfile}
            />
            <ChangePasswordModal
                isOpen={activeModal === 'password'}
                onClose={() => setActiveModal(null)}
            />
            <LogoutModal
                isOpen={activeModal === 'logout'}
                onClose={() => setActiveModal(null)}
                onConfirm={handleLogout}
            />
        </header>
    );
};

export default Header;
