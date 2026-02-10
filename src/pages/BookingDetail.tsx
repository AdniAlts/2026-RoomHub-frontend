import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { bookingService } from '../services/bookingService';
import type { Booking } from '../types';
import '../styles/BookingDetail.css';

const BookingDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchBookingDetail();
    }
  }, [id]);

  const fetchBookingDetail = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await bookingService.getBookingById(Number(id));
      setBooking(data);
    } catch (err) {
      console.error('Error fetching booking detail:', err);
      setError('Gagal memuat detail peminjaman');
    } finally {
      setLoading(false);
    }
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusBadge = (status: string) => {
    const statusClass = {
      'Pending': 'status-pending',
      'Approved': 'status-approved',
      'Rejected': 'status-rejected',
    }[status] || '';

    return <span className={`status-badge ${statusClass}`}>{status}</span>;
  };

  const handleStatusUpdate = async (newStatus: 'Approved' | 'Rejected') => {
    if (!booking) return;

    const confirmMessage = 
      newStatus === 'Approved' 
        ? 'Apakah Anda yakin ingin menyetujui peminjaman ini?'
        : 'Apakah Anda yakin ingin menolak peminjaman ini?';

    if (!window.confirm(confirmMessage)) {
      return;
    }

    try {
      setUpdating(true);
      setError(null);
      setSuccess(null);

      await bookingService.updateBookingStatus(booking.id, { status: newStatus });
      
      setSuccess(`Peminjaman berhasil ${newStatus === 'Approved' ? 'disetujui' : 'ditolak'}`);
      
      // Refresh data
      await fetchBookingDetail();

      // Auto hide success message after 3 seconds
      setTimeout(() => {
        setSuccess(null);
      }, 3000);
    } catch (err: any) {
      console.error('Error updating status:', err);
      setError(err.response?.data?.message || 'Gagal mengubah status peminjaman');
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!booking) return;

    if (!window.confirm('Apakah Anda yakin ingin menghapus peminjaman ini?')) {
      return;
    }

    try {
      setUpdating(true);
      setError(null);

      await bookingService.deleteBooking(booking.id);
      
      alert('Peminjaman berhasil dihapus');
      navigate('/');
    } catch (err: any) {
      console.error('Error deleting booking:', err);
      setError(err.response?.data?.message || 'Gagal menghapus peminjaman');
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="booking-detail-container">
        <div className="loading">Memuat detail peminjaman...</div>
      </div>
    );
  }

  if (error && !booking) {
    return (
      <div className="booking-detail-container">
        <div className="error-message">
          {error}
          <button onClick={() => navigate('/')} className="btn-back">
            Kembali ke Daftar
          </button>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="booking-detail-container">
        <div className="error-message">
          Peminjaman tidak ditemukan
          <button onClick={() => navigate('/')} className="btn-back">
            Kembali ke Daftar
          </button>
        </div>
      </div>
    );
  }

  const canUpdateStatus = booking.status === 'Pending';
  const duration = new Date(booking.endTime).getTime() - new Date(booking.startTime).getTime();
  const durationHours = Math.floor(duration / (1000 * 60 * 60));
  const durationMinutes = Math.floor((duration % (1000 * 60 * 60)) / (1000 * 60));

  return (
    <div className="booking-detail-container">
      <div className="detail-header">
        <button onClick={() => navigate('/')} className="btn-back">
          ← Kembali
        </button>
        <h1>Detail Peminjaman</h1>
      </div>

      {success && (
        <div className="success-message">
          ✓ {success}
        </div>
      )}

      {error && (
        <div className="error-message">
          ✗ {error}
        </div>
      )}

      <div className="detail-card">
        <div className="detail-section">
          <h2>Informasi Peminjaman</h2>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">ID Peminjaman:</span>
              <span className="detail-value">#{booking.id}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Status:</span>
              <span className="detail-value">{getStatusBadge(booking.status)}</span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h2>Informasi Ruangan</h2>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Nama Ruangan:</span>
              <span className="detail-value">{booking.room?.roomName || '-'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Kode Ruangan:</span>
              <span className="detail-value">{booking.room?.roomCode || '-'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Kapasitas:</span>
              <span className="detail-value">{booking.room?.capacity || '-'} orang</span>
            </div>
            {booking.room?.location && (
              <div className="detail-item">
                <span className="detail-label">Lokasi:</span>
                <span className="detail-value">{booking.room.location}</span>
              </div>
            )}
          </div>
        </div>

        <div className="detail-section">
          <h2>Informasi Peminjam</h2>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Nama Peminjam:</span>
              <span className="detail-value">{booking.borrowerName}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">ID Peminjam:</span>
              <span className="detail-value">{booking.borrowerId || '-'}</span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h2>Jadwal Peminjaman</h2>
          <div className="detail-grid">
            <div className="detail-item full-width">
              <span className="detail-label">Waktu Mulai:</span>
              <span className="detail-value">{formatDateTime(booking.startTime)}</span>
            </div>
            <div className="detail-item full-width">
              <span className="detail-label">Waktu Selesai:</span>
              <span className="detail-value">{formatDateTime(booking.endTime)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Durasi:</span>
              <span className="detail-value">
                {durationHours > 0 && `${durationHours} jam `}
                {durationMinutes > 0 && `${durationMinutes} menit`}
              </span>
            </div>
          </div>
        </div>

        {booking.purpose && (
          <div className="detail-section">
            <h2>Tujuan Peminjaman</h2>
            <div className="purpose-box">
              {booking.purpose}
            </div>
          </div>
        )}
      </div>

      {canUpdateStatus && (
        <div className="action-section">
          <h3>Ubah Status Peminjaman</h3>
          <p className="action-description">
            Setujui atau tolak peminjaman ruangan ini
          </p>
          <div className="action-buttons">
            <button
              onClick={() => handleStatusUpdate('Approved')}
              className="btn-approve"
              disabled={updating}
            >
              {updating ? 'Memproses...' : '✓ Setujui'}
            </button>
            <button
              onClick={() => handleStatusUpdate('Rejected')}
              className="btn-reject"
              disabled={updating}
            >
              {updating ? 'Memproses...' : '✗ Tolak'}
            </button>
          </div>
        </div>
      )}

      {booking.status !== 'Pending' && (
        <div className="info-box">
          <p>
            <strong>Status:</strong> Peminjaman ini sudah {booking.status === 'Approved' ? 'disetujui' : 'ditolak'}.
            {booking.status === 'Approved' && ' Ruangan sudah dapat digunakan sesuai jadwal.'}
          </p>
        </div>
      )}

      <div className="danger-zone">
        <h3>Danger Zone</h3>
        <p>Menghapus peminjaman akan menghapus semua data terkait.</p>
        <button
          onClick={handleDelete}
          className="btn-delete"
          disabled={updating}
        >
          {updating ? 'Memproses...' : 'Hapus Peminjaman'}
        </button>
      </div>
    </div>
  );
};

export default BookingDetail;
