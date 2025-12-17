import pool from '../config/db.js';

class ParkingRecord {
  static async create({ entryTime, vehicleId, recordedBy }) {
    const [result] = await pool.execute(
      'INSERT INTO parking_records (entrytime, vehicleid, recordedBy) VALUES (?, ?, ?)',
      [entrytime, vehicleid, recordedBy]
    );
    return result.insertId;
  }

  static async updateExit({ recordId, exitTime, totalHours, totalAmount }) {
    await pool.execute(
      'UPDATE parking_records SET exitTime = ?, totalHours = ?, totalAmount = ? WHERE recordId = ?',
      [exitTime, totalHours, totalAmount, recordId]
    );
  }

  static async findActiveByVehicleId(vehicleId) {
    const [rows] = await pool.execute(
      'SELECT * FROM parking_records WHERE vehicleId = ? AND exitTime IS NULL ORDER BY entryTime DESC LIMIT 1',
      [vehicleId]
    );
    return rows[0];
  }

  static async findByVehicleId(vehicleId) {
    const [rows] = await pool.execute(
      'SELECT pr.*, v.platenumber, v.vehicletype, u.fullname as recordedByName FROM parking_records pr JOIN vehicles v ON pr.vehicleId = v.vehicleId JOIN users u ON pr.recordedBy = u.userId WHERE pr.vehicleId = ? ORDER BY pr.entryTime DESC',
      [vehicleId]
    );
    return rows;
  }

  static async findAllActive() {
    const [rows] = await pool.execute(
      'SELECT pr.*, v.platenumber, v.vehicleType, u.fullname as driverName FROM parking_records pr JOIN vehicles v ON pr.vehicleId = v.vehicleId JOIN users u ON v.userId = u.userId WHERE pr.exitTime IS NULL ORDER BY pr.entryTime'
    );
    return rows;
  }

  static async getDailyReport(date) {
    const [rows] = await pool.execute(
      'SELECT COUNT(*) as parkedVehicles, SUM(totalamount) as revenue FROM parking_records WHERE DATE(entryTime) = ? AND exitTime IS NOT NULL',
      [date]
    );
    return rows[0];
  }

  static async getMonthlyReport(year, month) {
    const [rows] = await pool.execute(
      'SELECT COUNT(*) as parkedVehicles, SUM(totalamount) as revenue FROM parking_records WHERE YEAR(entryTime) = ? AND MONTH(entryTime) = ? AND exitTime IS NOT NULL',
      [year, month]
    );
    return rows[0];
  }
}

export default ParkingRecord;