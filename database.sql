-- Users table
CREATE TABLE IF NOT EXISTS users (
  userid INT AUTO_INCREMENT PRIMARY KEY,
  fullname VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('ParkingManager', 'Driver') NOT NULL
);

-- Vehicles table
CREATE TABLE IF NOT EXISTS vehicles (
  vehicleid INT AUTO_INCREMENT PRIMARY KEY,
  platenumber VARCHAR(20) UNIQUE NOT NULL,
  vehicletype VARCHAR(50) NOT NULL,
  userid INT NOT NULL,
  FOREIGN KEY (userid) REFERENCES users(userid) ON DELETE CASCADE
);

-- Parking records table
CREATE TABLE IF NOT EXISTS parking_records (
  recordId INT AUTO_INCREMENT PRIMARY KEY,
  entrytime DATETIME NOT NULL,
  exittime DATETIME NULL,
  totalhours INT NULL,
  totalamount DECIMAL(10,2) NULL,
  vehicled INT NOT NULL,
  recordedBy INT NOT NULL,
  FOREIGN KEY (vehicleid) REFERENCES vehicles(vehicleid) ON DELETE CASCADE,
  FOREIGN KEY (recordedBy) REFERENCES users(userid) ON DELETE CASCADE
);