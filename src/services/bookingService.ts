import api from './api';
import { Room, Booking, CreateBookingDto, UpdateStatusDto } from '../types';

// Room Services
export const roomService = {
  // Get all rooms
  getAllRooms: async () => {
    const response = await api.get<Room[]>('/rooms');
    return response.data;
  },

  // Get room by ID
  getRoomById: async (id: number) => {
    const response = await api.get<Room>(`/rooms/${id}`);
    return response.data;
  },
};

// Booking Services
export const bookingService = {
  // Get all bookings
  getAllBookings: async () => {
    const response = await api.get<Booking[]>('/bookings');
    return response.data;
  },

  // Get booking by ID
  getBookingById: async (id: number) => {
    const response = await api.get<Booking>(`/bookings/${id}`);
    return response.data;
  },

  // Create new booking
  createBooking: async (data: CreateBookingDto) => {
    const response = await api.post<Booking>('/bookings', data);
    return response.data;
  },

  // Update booking status
  updateBookingStatus: async (id: number, data: UpdateStatusDto) => {
    const response = await api.patch<Booking>(`/bookings/${id}/status`, data);
    return response.data;
  },

  // Delete booking (soft delete)
  deleteBooking: async (id: number) => {
    const response = await api.delete(`/bookings/${id}`);
    return response.data;
  },
};
