import React, { useState } from 'react';
import { Search, ChevronUp, ChevronDown, CheckSquare, Square } from 'lucide-react';

const UserRequest = () => {
    const [searchType, setSearchType] = useState('username'); // 'date' or 'username'
    const [searchText, setSearchText] = useState('');
    const [selectedRows, setSelectedRows] = useState([2]); // the 3rd row is selected in design
    
    // Mock data matching the design exactly
    const tableData = [
        { id: 0, firstName: 'Krishna', lastName: 'Das', userName: 'SP028', mobile: '809829919', email: 'Krishna@gmail.com', role: 'Maker', dateCreated: '19/06/2024', status: 'Active' },
        { id: 1, firstName: 'Krishna', lastName: 'Das', userName: 'SP028', mobile: '809829919', email: 'Krishna@gmail.com', role: 'Maker', dateCreated: '19/06/2024', status: 'Active' },
        { id: 2, firstName: 'Krishna', lastName: 'Das', userName: 'SP028', mobile: '809829919', email: 'Krishna@gmail.com', role: 'Maker', dateCreated: '19/06/2024', status: 'Active' },
    ];

    const toggleRowSelection = (id) => {
        setSelectedRows(prev => 
            prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
        );
    };

    const StatusBadge = ({ status }) => (
        <span style={{ 
            backgroundColor: '#f0fdf4', 
            color: '#16a34a', 
            padding: '4px 12px', 
            borderRadius: '4px',
            fontSize: '12px',
            fontWeight: '600'
        }}>
            {status}
        </span>
    );

    const SortIcon = () => (
        <div style={{ display: 'flex', flexDirection: 'column', opacity: 0.3, marginLeft: '6px' }}>
            <ChevronUp size={10} style={{ marginBottom: '-4px' }} />
            <ChevronDown size={10} />
        </div>
    );

    const thStyle = {
        padding: '16px',
        textAlign: 'left',
        fontSize: '13px',
        fontWeight: '600',
        color: '#4b5563',
        borderBottom: '1px solid #f3f4f6',
        backgroundColor: '#f9fafb'
    };

    const thContentStyle = {
        display: 'flex',
        alignItems: 'center',
        cursor: 'pointer'
    };

    const tdStyle = {
        padding: '16px',
        fontSize: '13px',
        color: '#374151',
        borderBottom: '1px solid #f3f4f6',
        whiteSpace: 'nowrap'
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* Header / Breadcrumbs */}
            <div>
                <div style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '8px' }}>
                    User Management / <span style={{ color: '#4b5563', fontWeight: '500' }}>User Request</span>
                </div>
                <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#1f2937', margin: 0 }}>
                    User Request
                </h1>
            </div>

            {/* Search Type Toggles */}
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center', marginTop: '8px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px', color: '#4b5563' }}>
                    <input 
                        type="radio" 
                        name="searchType" 
                        checked={searchType === 'date'} 
                        onChange={() => setSearchType('date')}
                        style={{ width: '16px', height: '16px', accentColor: '#8C0B14' }}
                    />
                    Search by Date Range
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px', color: '#4b5563' }}>
                    <input 
                        type="radio" 
                        name="searchType" 
                        checked={searchType === 'username'} 
                        onChange={() => setSearchType('username')}
                        style={{ width: '16px', height: '16px', accentColor: '#8C0B14' }}
                    />
                    Search by User Name
                </label>
            </div>

            {/* Search Input Container */}
            <div style={{ 
                backgroundColor: 'white', 
                padding: '24px', 
                borderRadius: '8px',
                border: '1px solid #f3f4f6'
            }}>
                <div style={{ 
                    position: 'relative', 
                    width: '320px'
                }}>
                    <Search size={16} color="#9ca3af" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input 
                        type="text" 
                        placeholder="Search User Name"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        style={{ 
                            width: '100%', 
                            padding: '10px 10px 10px 36px', 
                            border: '1px solid #e5e7eb', 
                            borderRadius: '6px',
                            fontSize: '14px',
                            outline: 'none'
                        }} 
                    />
                </div>
            </div>

            {/* Data Table */}
            <div style={{ 
                backgroundColor: 'white', 
                borderRadius: '8px', 
                border: '1px solid #f3f4f6',
                overflow: 'hidden'
            }}>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr>
                                <th style={{ ...thStyle, width: '48px', textAlign: 'center' }}>
                                    <Square size={16} color="#d1d5db" />
                                </th>
                                <th style={thStyle}><div style={thContentStyle}>first Name <SortIcon /></div></th>
                                <th style={thStyle}><div style={thContentStyle}>Last Name <SortIcon /></div></th>
                                <th style={thStyle}><div style={thContentStyle}>User Name <SortIcon /></div></th>
                                <th style={thStyle}><div style={thContentStyle}>Mobile No. <SortIcon /></div></th>
                                <th style={thStyle}><div style={thContentStyle}>Email ID <SortIcon /></div></th>
                                <th style={thStyle}><div style={thContentStyle}>Role <SortIcon /></div></th>
                                <th style={thStyle}><div style={thContentStyle}>Date Created <SortIcon /></div></th>
                                <th style={thStyle}><div style={thContentStyle}>Status <SortIcon /></div></th>
                                <th style={thStyle}><div style={thContentStyle}>Action <SortIcon /></div></th>
                            </tr>
                        </thead>
                        <tbody>
                            {tableData.map((row) => (
                                <tr key={row.id} style={{ backgroundColor: selectedRows.includes(row.id) ? '#f9fafb' : 'white' }}>
                                    <td style={{ ...tdStyle, textAlign: 'center' }}>
                                        <div onClick={() => toggleRowSelection(row.id)} style={{ cursor: 'pointer', display: 'flex', justifyContent: 'center' }}>
                                            {selectedRows.includes(row.id) ? (
                                                <div style={{ width: '16px', height: '16px', backgroundColor: '#8C0B14', borderRadius: '3px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                    <CheckSquare size={16} color="white" strokeWidth={3} style={{ margin: '-2px 0 0 0' }} />
                                                </div>
                                            ) : (
                                                <Square size={16} color="#d1d5db" />
                                            )}
                                        </div>
                                    </td>
                                    <td style={tdStyle}>{row.firstName}</td>
                                    <td style={tdStyle}>{row.lastName}</td>
                                    <td style={tdStyle}>{row.userName}</td>
                                    <td style={tdStyle}>{row.mobile}</td>
                                    <td style={tdStyle}>{row.email}</td>
                                    <td style={tdStyle}>{row.role}</td>
                                    <td style={tdStyle}>{row.dateCreated}</td>
                                    <td style={tdStyle}>
                                        <StatusBadge status={row.status} />
                                    </td>
                                    <td style={{ ...tdStyle, color: '#8C0B14', fontWeight: '500', cursor: 'pointer' }}>
                                        View Details
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div style={{ 
                    padding: '16px 24px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    borderTop: '1px solid #f3f4f6'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '13px', color: '#6b7280' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span>Row per page</span>
                            <div style={{ 
                                padding: '4px 8px', 
                                border: '1px solid #e5e7eb', 
                                borderRadius: '4px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                cursor: 'pointer'
                            }}>
                                3 <ChevronDown size={14} color="#9ca3af" />
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span>Go to</span>
                            <input 
                                type="text" 
                                value="9" 
                                readOnly
                                style={{ 
                                    width: '32px', 
                                    padding: '4px', 
                                    border: '1px solid #e5e7eb', 
                                    borderRadius: '4px',
                                    textAlign: 'center',
                                    color: '#374151'
                                }} 
                            />
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <button style={{ border: '1px solid #e5e7eb', background: 'white', borderRadius: '4px', padding: '4px 8px', color: '#d1d5db', cursor: 'pointer' }}>{"<"}</button>
                        <button style={{ border: '1px solid #e5e7eb', background: 'white', borderRadius: '4px', padding: '4px 12px', color: '#4b5563', cursor: 'pointer' }}>1</button>
                        <span style={{ color: '#9ca3af' }}>...</span>
                        <button style={{ border: '1px solid #e5e7eb', background: 'white', borderRadius: '4px', padding: '4px 12px', color: '#4b5563', cursor: 'pointer' }}>4</button>
                        <button style={{ border: '1px solid #e5e7eb', background: 'white', borderRadius: '4px', padding: '4px 12px', color: '#4b5563', cursor: 'pointer' }}>5</button>
                        <button style={{ border: '1px solid #8C0B14', background: 'white', borderRadius: '4px', padding: '4px 12px', color: '#8C0B14', fontWeight: '500', cursor: 'pointer' }}>6</button>
                        <button style={{ border: '1px solid #e5e7eb', background: 'white', borderRadius: '4px', padding: '4px 12px', color: '#4b5563', cursor: 'pointer' }}>7</button>
                        <button style={{ border: '1px solid #e5e7eb', background: 'white', borderRadius: '4px', padding: '4px 12px', color: '#4b5563', cursor: 'pointer' }}>8</button>
                        <span style={{ color: '#9ca3af' }}>...</span>
                        <button style={{ border: '1px solid #e5e7eb', background: 'white', borderRadius: '4px', padding: '4px 12px', color: '#4b5563', cursor: 'pointer' }}>50</button>
                        <button style={{ border: '1px solid #e5e7eb', background: 'white', borderRadius: '4px', padding: '4px 8px', color: '#4b5563', cursor: 'pointer' }}>{">"}</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserRequest;
