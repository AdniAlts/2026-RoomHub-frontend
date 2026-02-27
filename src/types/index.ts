// User / Auth Types
export interface User {
  userId: number;
  username: string;
  fullName: string;
  studentId?: string;
  role: 'Mahasiswa' | 'Admin';
}

// User CRUD Types
export interface UserResponse {
  id: number;
  username: string;
  fullName: string;
  studentId?: string;
  role: string;
}

export interface CreateUserDto {
  username: string;
  fullName: string;
  studentId?: string;
  password: string;
}

export interface UpdateUserDto {
  fullName: string;
  studentId?: string;
  password?: string;
}

export interface LoginDto {
  username: string;
  password: string;
}

export interface RegisterDto {
  username: string;
  fullName: string;
  studentId?: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  userId: number;
  username: string;
  fullName: string;
  studentId?: string;
  role: 'Mahasiswa' | 'Admin';
}

// Room Types
export interface Room {
  id: number;
  roomCode: string;
  roomName: string;
  capacity: number;
  location?: string;
}

// Booking Types
export interface Booking {
  id: number;
  roomId: number;
  borrowerName: string;
  borrowerId?: string;
  purpose?: string;
  startTime: string; // ISO date string
  endTime: string; // ISO date string
  status: 'Pending' | 'Approved' | 'Rejected';
  deletedAt?: string; // ISO date string
  room?: Room;
}

// DTOs for API requests
export interface CreateBookingDto {
  roomId: number;
  borrowerName: string;
  borrowerId: string;
  purpose: string;
  startTime: string; // ISO date string
  endTime: string; // ISO date string
}

export interface CreateRoomDto {
  roomCode: string;
  roomName: string;
  capacity: number;
  location?: string;
}

export interface UpdateStatusDto {
  status: 'Approved' | 'Rejected';
  adminNote?: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
  statusCode: number;
}
