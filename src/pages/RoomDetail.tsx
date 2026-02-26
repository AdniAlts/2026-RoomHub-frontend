import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { roomService } from '../services/bookingService';
import type { Room } from '../types';
import '../styles/RoomDetail.css';

const RoomDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [room, setRoom] = useState<Room | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [deleting, setDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState<string | null>(null);
    const [showConfirm, setShowConfirm] = useState(false);

    useEffect(() => {
        if (!id) return;
        fetchRoom();
    }, [id]);

    const fetchRoom = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await roomService.getRoomById(Number(id));
            setRoom(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Gagal memuat data ruangan');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!room) return;
        try {
            setDeleting(true);
            setDeleteError(null);
            await roomService.deleteRoom(room.id);
            navigate('/rooms');
        } catch (err: any) {
            setDeleteError(err.response?.data?.message || 'Gagal menghapus ruangan');
            setShowConfirm(false);
        } finally {
            setDeleting(false);
        }
    };

    if (loading) {
        return (
            <div className="room-detail-container">
                <div className="loading">
                    <span className="spinner" />
                    Memuat data ruangan...
                </div>
            </div>
        );
    }

    if (error || !room) {
        return (
            <div className="room-detail-container">
                <div className="error-card">
                    <p className="error-icon">⚠️</p>
                    <p>{error || 'Ruangan tidak ditemukan'}</p>
                    <button onClick={() => navigate('/rooms')} className="btn-back">
                        ← Kembali ke Daftar
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="room-detail-container">
            {/* Header */}
            <div className="detail-header">
                <button onClick={() => navigate('/rooms')} className="btn-back">
                    ← Kembali
                </button>
                <h1>Detail Ruangan</h1>
            </div>

            {/* Card */}
            <div className="detail-card">
                <div className="room-title-row">
                    <div>
                        <span className="room-code-badge">{room.roomCode}</span>
                        <h2 className="room-name">{room.roomName}</h2>
                    </div>
                </div>

                <div className="detail-grid">
                    <div className="detail-item">
                        <span className="detail-label">Kode Ruangan</span>
                        <span className="detail-value mono">{room.roomCode}</span>
                    </div>
                    <div className="detail-item">
                        <span className="detail-label">Nama Ruangan</span>
                        <span className="detail-value">{room.roomName}</span>
                    </div>
                    <div className="detail-item">
                        <span className="detail-label">Kapasitas</span>
                        <span className="detail-value">👥 {room.capacity} orang</span>
                    </div>
                    <div className="detail-item">
                        <span className="detail-label">Lokasi</span>
                        <span className="detail-value">
                            {room.location ? `📍 ${room.location}` : <span className="no-data">—</span>}
                        </span>
                    </div>
                </div>

                {deleteError && (
                    <div className="delete-error-banner">⚠️ {deleteError}</div>
                )}

                <div className="detail-actions">
                    <button
                        className="btn-delete"
                        onClick={() => setShowConfirm(true)}
                        disabled={deleting}
                    >
                        🗑 Hapus Ruangan
                    </button>
                </div>
            </div>

            {/* Confirm Dialog */}
            {showConfirm && (
                <div className="overlay">
                    <div className="confirm-dialog">
                        <p className="confirm-icon">⚠️</p>
                        <h3>Hapus Ruangan?</h3>
                        <p>
                            Ruangan <strong>{room.roomName}</strong> ({room.roomCode}) akan dihapus
                            permanen dan tidak dapat dikembalikan.
                        </p>
                        <div className="confirm-actions">
                            <button
                                className="btn-cancel"
                                onClick={() => setShowConfirm(false)}
                                disabled={deleting}
                            >
                                Batal
                            </button>
                            <button
                                className="btn-confirm-delete"
                                onClick={handleDelete}
                                disabled={deleting}
                            >
                                {deleting ? 'Menghapus...' : 'Ya, Hapus'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RoomDetail;
