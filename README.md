# Parking Management System Backend

A RESTful API for managing parking operations using Node.js, Express, and MySQL.

## Features

- User authentication and authorization (Parking Managers and Drivers)
- Vehicle registration
- Parking entry and exit recording
- Automatic fee calculation
- Reports for parked vehicles and revenue

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Set up MySQL database:
   - Create a database named `smart_complex_parking`
   - Run the `init.sql` script to create tables

3. Configure environment variables in `.env`:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=smart_complex_parking
   JWT_SECRET=your_jwt_secret
   ```

4. Start the server:
   ```
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login

### Parking (Drivers)
- `POST /api/parking/vehicles` - Register a vehicle
- `GET /api/parking/records` - View parking records

### Parking (Managers)
- `POST /api/parking/entry` - Record vehicle entry
- `POST /api/parking/exit` - Record vehicle exit
- `GET /api/parking/active` - View active parked vehicles

### Reports (Managers)
- `GET /api/reports/daily/:date` - Daily report
- `GET /api/reports/monthly/:year/:month` - Monthly report

## Fee Calculation
- First hour: 1500 RWF
- Each additional hour: 1000 RWF
- Partial hours are rounded up to full hours