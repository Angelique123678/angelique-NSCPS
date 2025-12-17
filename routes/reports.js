import express from 'express';
import ParkingRecord from '../models/ParkingRecord.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Manager: Daily report
router.get('/daily/:date', authenticate, authorize(['ParkingManager']), async (req, res) => {
  try {
    const { date } = req.params;
    const report = await ParkingRecord.getDailyReport(date);
    res.json(report);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Manager: Monthly report
router.get('/monthly/:year/:month', authenticate, authorize(['ParkingManager']), async (req, res) => {
  try {
    const { year, month } = req.params;
    const report = await ParkingRecord.getMonthlyReport(year, month);
    res.json(report);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;