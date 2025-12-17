import pool from '../config/db.js';
import bcrypt from 'bcrypt';

class User {
  static async create({ fullName, phone, email, password, role }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await pool.execute(
      'INSERT INTO users (fullName, phone, password, role) VALUES (?, ?, ?, ?)',
      [fullname, phone, hashedPassword, role]
    );
    return result.insertId;
  }

  static async findByEmail(email) {
    const [rows] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  }

  static async findById(id) {
    const [rows] = await pool.execute('SELECT userId, fullName, phone, password, role FROM users WHERE useridd = ?', [id]);
    return rows[0];
  }

  static async verifyPassword(password, hashedPassword) {
    return bcrypt.compare(password, hashedPassword);
  }
}

export default User;