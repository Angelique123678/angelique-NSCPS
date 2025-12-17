import pool from '../config/db.js';

class Vehicle {
  static async create({ plateNumber, vehicleType, userId }) {
    const [result] = await pool.execute(
      'INSERT INTO vehicles (platenumber, vehicletype, userid) VALUES (?, ?, ?)',
      [plateNumber, vehicleType, userId]
    );
    return result.insertId;
  }

  static async findByPlateNumber(plateNumber) {
    const [rows] = await pool.execute('SELECT * FROM vehicles WHERE platenumber = ?', [plateNumber]);
    return rows[0];
  }

  static async findByUserId(userId) {
    const [rows] = await pool.execute('SELECT * FROM vehicles WHERE userid = ?', [userId]);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.execute('SELECT * FROM vehicles WHERE vehicleid = ?', [id]);
    return rows[0];
  }
}

export default Vehicle;