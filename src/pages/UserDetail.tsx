import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { userService } from '../services/bookingService';
import type { UserResponse, UpdateUserDto } from '../types';
import '../styles/UserDetail.css';

const UserDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [user, setUser] = useState<UserResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Edit state
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState<UpdateUserDto>({ fullName: '', studentId: '' });
    const [editError, setEditError] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);

    // Delete state
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [deleteError, setDeleteError] = useState<string | null>(null);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        fetchUser();
    }, [id]);

    const fetchUser = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await userService.getUserById(Number(id));
            setUser(data);
            setEditData({ fullName: data.fullName, studentId: data.studentId || '' });
        } catch (err) {
            setError('Gagal memuat data pengguna');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = async () => {
        if (!editData.fullName.trim()) {
            setEditError('Nama lengkap wajib diisi');
            return;
        }

        try {
            setSaving(true);
            setEditError(null);
            await userService.updateUser(Number(id), {
                fullName: editData.fullName,
                studentId: editData.studentId || undefined,
                password: editData.password || undefined,
            });
            setIsEditing(false);
            fetchUser();
        } catch (err: any) {
            setEditError(err.response?.data?.message || 'Gagal mengupdate pengguna');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        try {
            setDeleting(true);
            setDeleteError(null);
            await userService.deleteUser(Number(id));
            navigate('/users');
        } catch (err: any) {
            setDeleteError(err.response?.data?.message || 'Gagal menghapus pengguna');
            setShowDeleteDialog(false);
        } finally {
            setDeleting(false);
        }
    };

    if (loading) {
        return (
            <div className="user-detail-container">
                <div className="loading">
                    <span className="spinner" />
                    Memuat data pengguna...
                </div>
            </div>
        );
    }

    if (error || !user) {
        return (
            <div className="user-detail-container">
                <div className="error-message">
                    {error || 'Pengguna tidak ditemukan'}
                    <button onClick={() => navigate('/users')} className="retry-button">
                        Kembali ke Daftar
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="user-detail-container">
            <div className="detail-header">
                <button onClick={() => navigate('/users')} className="btn-back">
                    ← Kembali
                </button>
                <h1>Detail Pengguna</h1>
            </div>

            {deleteError && (
                <div className="error-message">✗ {deleteError}</div>
            )}

            <div className="detail-card">
                {!isEditing ? (
                    <>
                        <div className="info-grid">
                            <div className="info-item">
                                <span className="info-label">Username</span>
                                <span className="info-value">
                                    <span className="username-badge">{user.username}</span>
                                </span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Nama Lengkap</span>
                                <span className="info-value">{user.fullName}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">NIM/NIP</span>
                                <span className="info-value">
                                    {user.studentId || <span className="no-data">Tidak ada</span>}
                                </span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Role</span>
                                <span className="info-value">
                                    <span className={`role-badge role-${user.role.toLowerCase()}`}>
                                        {user.role}
                                    </span>
                                </span>
                            </div>
                        </div>

                        <div className="detail-actions">
                            <button onClick={() => setIsEditing(true)} className="btn-edit">
                                ✏️ Edit Pengguna
                            </button>
                            <button onClick={() => setShowDeleteDialog(true)} className="btn-delete">
                                🗑️ Hapus Pengguna
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="edit-form">
                        <h3>Edit Pengguna</h3>
                        {editError && <div className="error-message small">✗ {editError}</div>}

                        <div className="form-group">
                            <label>Nama Lengkap</label>
                            <input
                                type="text"
                                value={editData.fullName}
                                onChange={(e) => setEditData({ ...editData, fullName: e.target.value })}
                                disabled={saving}
                            />
                        </div>

                        <div className="form-group">
                            <label>NIM/NIP</label>
                            <input
                                type="text"
                                value={editData.studentId || ''}
                                onChange={(e) => setEditData({ ...editData, studentId: e.target.value })}
                                disabled={saving}
                            />
                        </div>

                        <div className="form-group">
                            <label>Password Baru (kosongkan jika tidak ingin ganti)</label>
                            <input
                                type="password"
                                value={editData.password || ''}
                                onChange={(e) => setEditData({ ...editData, password: e.target.value })}
                                placeholder="Minimal 6 karakter"
                                disabled={saving}
                            />
                        </div>

                        <div className="edit-actions">
                            <button onClick={() => { setIsEditing(false); setEditError(null); }} className="btn-secondary" disabled={saving}>
                                Batal
                            </button>
                            <button onClick={handleEdit} className="btn-primary" disabled={saving}>
                                {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Delete Confirmation Dialog */}
            {showDeleteDialog && (
                <div className="overlay">
                    <div className="dialog">
                        <h3>Konfirmasi Hapus</h3>
                        <p>Apakah Anda yakin ingin menghapus pengguna <strong>{user.fullName}</strong>?</p>
                        <p className="warning-text">Tindakan ini tidak dapat dibatalkan.</p>
                        <div className="dialog-actions">
                            <button onClick={() => setShowDeleteDialog(false)} className="btn-secondary" disabled={deleting}>
                                Batal
                            </button>
                            <button onClick={handleDelete} className="btn-danger" disabled={deleting}>
                                {deleting ? 'Menghapus...' : 'Hapus'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserDetail;
