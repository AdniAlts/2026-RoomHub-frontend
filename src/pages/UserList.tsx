import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { userService } from '../services/bookingService';
import type { UserResponse } from '../types';
import '../styles/UserList.css';

const UserList = () => {
    const navigate = useNavigate();
    const [users, setUsers] = useState<UserResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await userService.getAllUsers();
            setUsers(data);
        } catch (err) {
            setError('Gagal memuat data pengguna');
            console.error('Error fetching users:', err);
        } finally {
            setLoading(false);
        }
    };

    const filteredUsers = users.filter((user) =>
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (user.studentId ?? '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="user-list-container">
                <div className="loading">
                    <span className="spinner" />
                    Memuat data pengguna...
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="user-list-container">
                <div className="error-message">
                    {error}
                    <button onClick={fetchUsers} className="retry-button">
                        Coba Lagi
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="user-list-container">
            <div className="header">
                <div className="header-left">
                    <h1>Daftar Pengguna</h1>
                    <span className="total-badge">{users.length} pengguna</span>
                </div>
                <div className="header-actions">
                    <button onClick={() => navigate('/users/new')} className="add-button">
                        + Tambah Pengguna
                    </button>
                    <button onClick={fetchUsers} className="refresh-button">
                        ↻ Refresh
                    </button>
                </div>
            </div>

            <div className="filter-section">
                <div className="search-box">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Cari username, nama, atau NIM..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />
                    {searchTerm && (
                        <button
                            onClick={() => setSearchTerm('')}
                            className="clear-search"
                            title="Hapus pencarian"
                        >
                            ✕
                        </button>
                    )}
                </div>
                {searchTerm && (
                    <div className="filter-info">
                        Menampilkan {filteredUsers.length} dari {users.length} pengguna
                    </div>
                )}
            </div>

            {users.length === 0 ? (
                <div className="empty-state">
                    <p className="empty-icon">👤</p>
                    <p>Belum ada data pengguna</p>
                </div>
            ) : filteredUsers.length === 0 ? (
                <div className="empty-state">
                    <p className="empty-icon">🔍</p>
                    <p>Tidak ada pengguna yang sesuai dengan pencarian</p>
                    <button onClick={() => setSearchTerm('')} className="btn-reset">
                        Reset Pencarian
                    </button>
                </div>
            ) : (
                <div className="table-container">
                    <table className="user-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Username</th>
                                <th>Nama Lengkap</th>
                                <th>NIM/NIP</th>
                                <th>Role</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.map((user, index) => (
                                <tr key={user.id}>
                                    <td className="col-index">{index + 1}</td>
                                    <td>
                                        <span className="username-badge">{user.username}</span>
                                    </td>
                                    <td className="col-name">{user.fullName}</td>
                                    <td>
                                        {user.studentId ? (
                                            <span className="student-id">{user.studentId}</span>
                                        ) : (
                                            <span className="no-data">—</span>
                                        )}
                                    </td>
                                    <td>
                                        <span className={`role-badge role-${user.role.toLowerCase()}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            onClick={() => navigate(`/users/${user.id}`)}
                                            className="btn-detail"
                                            title="Lihat Detail"
                                        >
                                            Detail
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <div className="footer">
                <p>
                    Total: <strong>{users.length}</strong> pengguna
                    {searchTerm && ` • Ditampilkan: ${filteredUsers.length}`}
                </p>
            </div>
        </div>
    );
};

export default UserList;
