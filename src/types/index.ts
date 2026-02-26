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
