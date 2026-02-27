import api from './api';
import type { Room, Booking, CreateBookingDto, UpdateStatusDto, CreateRoomDto, UserResponse, CreateUserDto, UpdateUserDto } from '../types';

// User Services (Admin only)
export const userService = {
  getAllUsers: async () => {
    const response = await api.get<UserResponse[]>('/Users');
    return response.data;
  },

  getUserById: async (id: number) => {
    const response = await api.get<UserResponse>(`/Users/${id}`);
    return response.data;
  },

  createUser: async (data: CreateUserDto) => {
    const response = await api.post<UserResponse>('/Users', data);
    return response.data;
  },

  updateUser: async (id: number, data: UpdateUserDto) => {
    const response = await api.put(`/Users/${id}`, data);
    return response.data;
  },

  deleteUser: async (id: number) => {
    const response = await api.delete(`/Users/${id}`);
    return response.data;
  },
};

// Room Services
export const roomService = {
  // Get all rooms
  getAllRooms: async () => {
    const response = await api.get<Room[]>('/Rooms');
    return response.data;
  },

  // Get room by ID
  getRoomById: async (id: number) => {
    const response = await api.get<Room>(`/Rooms/${id}`);
    return response.data;
  },

  // Create new room
  createRoom: async (data: CreateRoomDto) => {
    const response = await api.post<Room>('/Rooms', data);
    return response.data;
  },

  // Delete room (hard delete)
  deleteRoom: async (id: number) => {
    const response = await api.delete(`/Rooms/${id}`);
    return response.data;
  },
};

// Booking Services
export const bookingService = {
  // Get all bookings
  getAllBookings: async () => {
    const response = await api.get<Booking[]>('/Bookings');
    return response.data;
  },

  // Get booking by ID
  getBookingById: async (id: number) => {
    const response = await api.get<Booking>(`/Bookings/${id}`);
    return response.data;
  },

  // Create new booking
  createBooking: async (data: CreateBookingDto) => {
    const response = await api.post<Booking>('/Bookings', data);
    return response.data;
  },

  // Update booking status
  updateBookingStatus: async (id: number, data: UpdateStatusDto) => {
    const response = await api.patch<Booking>(`/Bookings/${id}/status`, data);
    return response.data;
  },

  // Delete booking (soft delete)
  deleteBooking: async (id: number) => {
    const response = await api.delete(`/Bookings/${id}`);
    return response.data;
  },
};
