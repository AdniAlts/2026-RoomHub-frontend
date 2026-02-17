import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingService } from '../services/bookingService';
import type { Booking } from '../types';
import '../styles/BookingList.css';

const BookingList = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await bookingService.getAllBookings();
      setBookings(data);
    } catch (err) {
      setError('Gagal memuat data peminjaman');
      console.error('Error fetching bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('id-ID', {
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

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch = 
      booking.borrowerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.id.toString().includes(searchTerm);
    
    const matchesStatus = statusFilter === 'All' || booking.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleClearFilters = () => {
    setSearchTerm('');
    setStatusFilter('All');
  };

  if (loading) {
    return (
      <div className="booking-list-container">
        <div className="loading">Memuat data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="booking-list-container">
        <div className="error-message">
          {error}
          <button onClick={fetchBookings} className="retry-button">
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-list-container">
      <div className="header">
        <h1>Daftar Peminjaman Ruangan</h1>
        <button onClick={fetchBookings} className="refresh-button">
          ↻ Refresh
        </button>
      </div>

      <div className="filter-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Cari ID atau nama peminjam..."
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

        <div className="filter-box">
          <label htmlFor="statusFilter">Status:</label>
          <select
            id="statusFilter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="status-filter"
          >
            <option value="All">Semua</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {(searchTerm || statusFilter !== 'All') && (
          <button onClick={handleClearFilters} className="clear-filters">
            Reset Filter
          </button>
        )}

        <div className="filter-info">
          Menampilkan {filteredBookings.length} dari {bookings.length} peminjaman
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="empty-state">
          <p>Belum ada data peminjaman</p>
        </div>
      ) : filteredBookings.length === 0 ? (
        <div className="empty-state">
          <p>Tidak ada data yang sesuai dengan filter</p>
          <button onClick={handleClearFilters} className="btn-reset">
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="table-container">
          <table className="booking-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nama Peminjam</th>
                <th>ID Peminjam</th>
                <th>Ruangan</th>
                <th>Kode Ruangan</th>
                <th>Tujuan</th>
                <th>Waktu Mulai</th>
                <th>Waktu Selesai</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.id}</td>
                  <td>{booking.borrowerName}</td>
                  <td>{booking.borrowerId || '-'}</td>
                  <td>{booking.room?.roomName || '-'}</td>
                  <td>{booking.room?.roomCode || '-'}</td>
                  <td>{booking.purpose || '-'}</td>
                  <td>{formatDateTime(booking.startTime)}</td>
                  <td>{formatDateTime(booking.endTime)}</td>
                  <td>{getStatusBadge(booking.status)}</td>
                  <td>
                    <button
                      onClick={() => navigate(`/booking/${booking.id}`)}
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
          Total: {bookings.length} peminjaman
          {(searchTerm || statusFilter !== 'All') && 
            ` • Ditampilkan: ${filteredBookings.length}`
          }
        </p>
      </div>
    </div>
  );
};

export default BookingList;
