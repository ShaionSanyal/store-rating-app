import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const ROLE_LABELS = { admin: 'Admin', user: 'User', store_owner: 'Store Owner' };

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '' });
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('ASC');

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const params = { ...filters, sortBy, sortOrder };
      const { data } = await api.get('/admin/users', { params });
      setUsers(data.users);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { fetchUsers(); }, [filters, sortBy, sortOrder]);

  const toggleSort = (field) => {
    if (sortBy === field) setSortOrder(o => o === 'ASC' ? 'DESC' : 'ASC');
    else { setSortBy(field); setSortOrder('ASC'); }
  };

  const SortIcon = ({ field }) => sortBy === field ? (sortOrder === 'ASC' ? ' ↑' : ' ↓') : ' ↕';

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">{users.length} user(s) found</p>
        </div>
        <Link to="/admin/users/add" className="btn btn-primary">+ Add User</Link>
      </div>

      <div className="table-container">
        <div className="table-header">
          <div className="table-title">User List</div>
          <div className="table-filters">
            {['name', 'email', 'address'].map(f => (
              <input
                key={f}
                className="filter-input"
                placeholder={`Filter ${f}`}
                value={filters[f]}
                onChange={e => setFilters({ ...filters, [f]: e.target.value })}
              />
            ))}
            <select className="filter-input" value={filters.role} onChange={e => setFilters({ ...filters, role: e.target.value })}>
              <option value="">All Roles</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
              <option value="store_owner">Store Owner</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="loading-page"><div className="spinner" /></div>
        ) : users.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">👥</div>
            <div className="empty-text">No users found</div>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                {[['name', 'Name'], ['email', 'Email'], ['address', 'Address'], ['role', 'Role']].map(([f, l]) => (
                  <th key={f} className={sortBy === f ? 'sorted' : ''} onClick={() => toggleSort(f)}>
                    {l}<SortIcon field={f} />
                  </th>
                ))}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td style={{ color: 'var(--text)', fontWeight: 500 }}>{u.name}</td>
                  <td style={{ fontFamily: 'var(--mono)', fontSize: 12 }}>{u.email}</td>
                  <td>{u.address || '—'}</td>
                  <td><span className={`badge badge-${u.role}`}>{ROLE_LABELS[u.role]}</span></td>
                  <td>
                    <Link to={`/admin/users/${u.id}`} className="btn btn-secondary btn-sm">View</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
