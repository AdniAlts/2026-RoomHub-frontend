import { useEffect, useState } from 'react';
import { bookingService, roomService } from '../services/bookingService';
import type { Room, CreateBookingDto } from '../types';
import '../styles/BookingForm.css';

const BookingForm = () => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingRooms, setLoadingRooms] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState<CreateBookingDto>({
    roomId: 0,
    borrowerName: '',
    borrowerId: '',
    purpose: '',
    startTime: '',
    endTime: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      setLoadingRooms(true);
      const data = await roomService.getAllRooms();
      setRooms(data);
    } catch (err) {
      console.error('Error fetching rooms:', err);
      setError('Gagal memuat daftar ruangan');
    } finally {
      setLoadingRooms(false);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.roomId || formData.roomId === 0) {
      newErrors.roomId = 'Pilih ruangan';
    }

    if (!formData.borrowerName.trim()) {
      newErrors.borrowerName = 'Nama peminjam harus diisi';
    } else if (formData.borrowerName.trim().length < 3) {
      newErrors.borrowerName = 'Nama peminjam minimal 3 karakter';
    }

    if (!formData.borrowerId.trim()) {
      newErrors.borrowerId = 'ID peminjam harus diisi';
    }

    if (!formData.purpose.trim()) {
      newErrors.purpose = 'Tujuan peminjaman harus diisi';
    } else if (formData.purpose.trim().length < 5) {
      newErrors.purpose = 'Tujuan peminjaman minimal 5 karakter';
    }

    if (!formData.startTime) {
      newErrors.startTime = 'Waktu mulai harus diisi';
    }

    if (!formData.endTime) {
      newErrors.endTime = 'Waktu selesai harus diisi';
    }

    if (formData.startTime && formData.endTime) {
      const start = new Date(formData.startTime);
      const end = new Date(formData.endTime);
      const now = new Date();

      if (start < now) {
        newErrors.startTime = 'Waktu mulai tidak boleh di masa lalu';
      }

      if (end <= start) {
        newErrors.endTime = 'Waktu selesai harus setelah waktu mulai';
      }

      const diffMs = end.getTime() - start.getTime();
      const diffHours = diffMs / (1000 * 60 * 60);
      
      if (diffHours < 0.5) {
        newErrors.endTime = 'Durasi minimal 30 menit';
      }

      if (diffHours > 24) {
        newErrors.endTime = 'Durasi maksimal 24 jam';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'roomId' ? parseInt(value) : value,
    }));
    
    // Clear error for this field when user types
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setSuccess(false);

      // Convert datetime-local to UTC ISO string for PostgreSQL
      const bookingData: CreateBookingDto = {
        ...formData,
        startTime: new Date(formData.startTime).toISOString(),
        endTime: new Date(formData.endTime).toISOString(),
      };

      await bookingService.createBooking(bookingData);
      
      setSuccess(true);
      setFormData({
        roomId: 0,
        borrowerName: '',
        borrowerId: '',
        purpose: '',
        startTime: '',
        endTime: '',
      });
      setErrors({});

      // Auto hide success message after 5 seconds
      setTimeout(() => {
        setSuccess(false);
      }, 5000);
    } catch (err: any) {
      console.error('Error creating booking:', err);
      setError(err.response?.data?.message || 'Gagal membuat peminjaman');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      roomId: 0,
      borrowerName: '',
      borrowerId: '',
      purpose: '',
      startTime: '',
      endTime: '',
    });
    setErrors({});
    setError(null);
    setSuccess(false);
  };

  if (loadingRooms) {
    return (
      <div className="booking-form-container">
        <div className="loading">Memuat formulir...</div>
      </div>
    );
  }

  return (
    <div className="booking-form-container">
      <div className="form-header">
        <h1>Form Peminjaman Ruangan</h1>
        <p>Silakan isi formulir di bawah untuk mengajukan peminjaman ruangan</p>
      </div>

      {success && (
        <div className="success-message">
          ✓ Peminjaman berhasil dibuat! Status: Menunggu persetujuan
        </div>
      )}

      {error && (
        <div className="error-message">
          ✗ {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="booking-form">
        <div className="form-group">
          <label htmlFor="roomId">
            Ruangan <span className="required">*</span>
          </label>
          <select
            id="roomId"
            name="roomId"
            value={formData.roomId}
            onChange={handleChange}
            className={errors.roomId ? 'error' : ''}
          >
            <option value={0}>-- Pilih Ruangan --</option>
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.roomCode} - {room.roomName} (Kapasitas: {room.capacity})
              </option>
            ))}
          </select>
          {errors.roomId && <span className="error-text">{errors.roomId}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="borrowerName">
              Nama Peminjam <span className="required">*</span>
            </label>
            <input
              type="text"
              id="borrowerName"
              name="borrowerName"
              value={formData.borrowerName}
              onChange={handleChange}
              placeholder="Masukkan nama lengkap"
              className={errors.borrowerName ? 'error' : ''}
            />
            {errors.borrowerName && (
              <span className="error-text">{errors.borrowerName}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="borrowerId">
              ID Peminjam <span className="required">*</span>
            </label>
            <input
              type="text"
              id="borrowerId"
              name="borrowerId"
              value={formData.borrowerId}
              onChange={handleChange}
              placeholder="NIM/NIP/ID"
              className={errors.borrowerId ? 'error' : ''}
            />
            {errors.borrowerId && (
              <span className="error-text">{errors.borrowerId}</span>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="purpose">
            Tujuan Peminjaman <span className="required">*</span>
          </label>
          <textarea
            id="purpose"
            name="purpose"
            value={formData.purpose}
            onChange={handleChange}
            placeholder="Jelaskan tujuan peminjaman ruangan"
            rows={4}
            className={errors.purpose ? 'error' : ''}
          />
          {errors.purpose && <span className="error-text">{errors.purpose}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="startTime">
              Waktu Mulai <span className="required">*</span>
            </label>
            <input
              type="datetime-local"
              id="startTime"
              name="startTime"
              value={formData.startTime}
              onChange={handleChange}
              className={errors.startTime ? 'error' : ''}
            />
            {errors.startTime && (
              <span className="error-text">{errors.startTime}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="endTime">
              Waktu Selesai <span className="required">*</span>
            </label>
            <input
              type="datetime-local"
              id="endTime"
              name="endTime"
              value={formData.endTime}
              onChange={handleChange}
              className={errors.endTime ? 'error' : ''}
            />
            {errors.endTime && (
              <span className="error-text">{errors.endTime}</span>
            )}
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            onClick={handleReset}
            className="btn-secondary"
            disabled={loading}
          >
            Reset
          </button>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Menyimpan...' : 'Ajukan Peminjaman'}
          </button>
        </div>
      </form>

      <div className="form-footer">
        <p className="info-text">
          <strong>Catatan:</strong> Peminjaman akan diproses oleh admin. Anda akan 
          menerima notifikasi setelah peminjaman disetujui atau ditolak.
        </p>
      </div>
    </div>
  );
};

export default BookingForm;
