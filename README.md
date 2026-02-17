# RoomHub Frontend

Modern room booking management system built with React, TypeScript, and Vite.

## Features

- 📋 Complete booking management (Create, Read, Update, Delete)
- 🔍 Search by booking ID or borrower name
- 🎯 Filter by booking status (Pending, Approved, Rejected)
- ✅ Form validation with real-time feedback
- 🎨 Responsive design for all devices
- 🔄 Status workflow management
- ⚡ Fast development with Vite HMR

## Tech Stack

- **React 19.2.0** - UI framework
- **TypeScript** - Type safety
- **Vite 7.3.1** - Build tool
- **React Router DOM 7.13.0** - Routing
- **Axios 1.13.5** - API integration
- **ESLint** - Code quality

## Getting Started

### Prerequisites

- Node.js 18+
- Backend API running on http://localhost:5195

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

## Project Structure

```
src/
├── components/     # Reusable components
├── pages/          # Page components
├── services/       # API service layer
├── styles/         # CSS stylesheets
└── types/          # TypeScript types
```

## API Integration

The frontend connects to the ASP.NET Core backend API at `http://localhost:5195/api`

Endpoints used:
- `GET /Bookings` - Get all bookings
- `POST /Bookings` - Create new booking
- `GET /Bookings/{id}` - Get booking by ID
- `PUT /Bookings/{id}/status` - Update booking status
- `DELETE /Bookings/{id}` - Delete booking
- `GET /Rooms` - Get all rooms
