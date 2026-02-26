import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { roomService } from '../services/bookingService';
import type { CreateRoomDto } from '../types';
import '../styles/RoomForm.css';

const RoomForm = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [formData, setFormData] = useState<CreateRoomDto>({
        roomCode: '',
        roomName: '',
        capacity: 0,
        location: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: name === 'capacity' ? parseInt(value) || 0 : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            await roomService.createRoom(formData);
            navigate('/rooms');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Gagal menambahkan ruangan. Silakan coba lagi.');
            console.error('Error creating room:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="room-form-container">
            <div className="form-card">
                <div className="form-header">
                    <h1>Tambah Ruangan Baru</h1>
                    <p>Silakan isi detail ruangan di bawah ini.</p>
                </div>

                {error && <div className="error-banner">{error}</div>}

                <form onSubmit={handleSubmit} className="room-form">
                    <div className="form-group">
                        <label htmlFor="roomCode">Kode Ruangan</label>
                        <input
                            type="text"
                            id="roomCode"
                            name="roomCode"
                            value={formData.roomCode}
                            onChange={handleChange}
                            placeholder="Contoh: R-101"
                            required
                            disabled={loading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="roomName">Nama Ruangan</label>
                        <input
                            type="text"
                            id="roomName"
                            name="roomName"
                            value={formData.roomName}
                            onChange={handleChange}
                            placeholder="Contoh: Ruang Meeting Utama"
                            required
                            disabled={loading}
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="capacity">Kapasitas (Orang)</label>
                            <input
                                type="number"
                                id="capacity"
                                name="capacity"
                                value={formData.capacity}
                                onChange={handleChange}
                                min="1"
                                required
                                disabled={loading}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="location">Lokasi / Lantai</label>
                        <input
                            type="text"
                            id="location"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            placeholder="Contoh: Lantai 2, Sayap Timur"
                            disabled={loading}
                        />
                    </div>

                    <div className="form-actions">
                        <button
                            type="button"
                            onClick={() => navigate('/rooms')}
                            className="btn-cancel"
                            disabled={loading}
                        >
                            Batal
                        </button>
                        <button type="submit" className="btn-submit" disabled={loading}>
                            {loading ? 'Menyimpan...' : 'Simpan Ruangan'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RoomForm;
