import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { roomService } from '../services/bookingService';
import type { Room } from '../types';
import '../styles/RoomList.css';

const RoomList = () => {
  const navigate = useNavigate();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await roomService.getAllRooms();
      setRooms(data);
    } catch (err) {
      setError('Gagal memuat data ruangan');
      console.error('Error fetching rooms:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredRooms = rooms.filter((room) =>
    room.roomCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    room.roomName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (room.location ?? '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    // ... unchanged lines ...
    return (
      <div className="room-list-container">
        <div className="loading">
          <span className="spinner" />
          Memuat data ruangan...
        </div>
      </div>
    );
  }

  if (error) {
    // ... unchanged lines ...
    return (
      <div className="room-list-container">
        <div className="error-message">
          {error}
          <button onClick={fetchRooms} className="retry-button">
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="room-list-container">
      <div className="header">
        <div className="header-left">
          <h1>Daftar Ruangan</h1>
          <span className="total-badge">{rooms.length} ruangan</span>
        </div>
        <div className="header-actions">
          <button onClick={() => navigate('/rooms/new')} className="add-button">
            + Tambah Ruangan
          </button>
          <button onClick={fetchRooms} className="refresh-button">
            ↻ Refresh
          </button>
        </div>
      </div>

      <div className="filter-section">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Cari kode, nama, atau lokasi ruangan..."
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
            Menampilkan {filteredRooms.length} dari {rooms.length} ruangan
          </div>
        )}
      </div>

      {rooms.length === 0 ? (
        <div className="empty-state">
          <p className="empty-icon">🏢</p>
          <p>Belum ada data ruangan</p>
        </div>
      ) : filteredRooms.length === 0 ? (
        <div className="empty-state">
          <p className="empty-icon">🔍</p>
          <p>Tidak ada ruangan yang sesuai dengan pencarian</p>
          <button onClick={() => setSearchTerm('')} className="btn-reset">
            Reset Pencarian
          </button>
        </div>
      ) : (
        <div className="table-container">
          <table className="room-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Kode Ruangan</th>
                <th>Nama Ruangan</th>
                <th>Kapasitas</th>
                <th>Lokasi</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredRooms.map((room, index) => (
                <tr key={room.id}>
                  <td className="col-index">{index + 1}</td>
                  <td>
                    <span className="room-code-badge">{room.roomCode}</span>
                  </td>
                  <td className="col-name">{room.roomName}</td>
                  <td className="col-capacity">
                    <span className="capacity-badge">
                      👥 {room.capacity}
                    </span>
                  </td>
                  <td className="col-location">
                    {room.location ? (
                      <span className="location-text">📍 {room.location}</span>
                    ) : (
                      <span className="no-data">—</span>
                    )}
                  </td>
                  <td>
                    <button
                      onClick={() => navigate(`/rooms/${room.id}`)}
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
          Total: <strong>{rooms.length}</strong> ruangan
          {searchTerm && ` • Ditampilkan: ${filteredRooms.length}`}
        </p>
      </div>
    </div>
  );
};

export default RoomList;
