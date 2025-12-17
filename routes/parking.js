import express from 'express';
import Vehicle from '../models/Vehicle.js';
import ParkingRecord from '../models/ParkingRecord.js';
import { calculateFee } from '../utils/feeCalculator.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validate, vehicleValidation, entryValidation, exitValidation } from '../middleware/validate.js';

const router = express.Router();

// Driver: Add vehicle
router.post('/vehicles', authenticate, authorize(['Driver']), validate(vehicleValidation), async (req, res) => {
  try {
    const { plateNumber, vehicleType } = req.body;
    const existingVehicle = await Vehicle.findByPlateNumber(plateNumber);
    if (existingVehicle) return res.status(400).json({ error: 'Vehicle already registered' });

    const vehicleId = await Vehicle.create({ plateNumber, vehicleType, userId: req.user.userId });
    res.status(201).json({ vehicleId, plateNumber, vehicleType });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Driver: View own parking records
router.get('/records', authenticate, authorize(['Driver']), async (req, res) => {
  try {
    const vehicles = await Vehicle.findByUserId(req.user.userId);
    const records = [];
    for (const vehicle of vehicles) {
      const vehicleRecords = await ParkingRecord.findByVehicleId(vehicle.vehicleId);
      records.push(...vehicleRecords);
    }
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Manager: Record entry
router.post('/entry', authenticate, authorize(['ParkingManager']), validate(entryValidation), async (req, res) => {
  try {
    const { plateNumber } = req.body;
    const vehicle = await Vehicle.findByPlateNumber(plateNumber);
    if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' });

    const activeRecord = await ParkingRecord.findActiveByVehicleId(vehicle.vehicleId);
    if (activeRecord) return res.status(400).json({ error: 'Vehicle already parked' });

    const entryTime = new Date();
    const recordId = await ParkingRecord.create({ entryTime, vehicleId: vehicle.vehicleId, recordedBy: req.user.userId });
    res.status(201).json({ recordId, entryTime });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Manager: Record exit
router.post('/exit', authenticate, authorize(['ParkingManager']), validate(exitValidation), async (req, res) => {
  try {
    const { plateNumber } = req.body;
    const vehicle = await Vehicle.findByPlateNumber(plateNumber);
    if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' });

    const activeRecord = await ParkingRecord.findActiveByVehicleId(vehicle.vehicleId);
    if (!activeRecord) return res.status(400).json({ error: 'No active parking record' });

    const exitTime = new Date();
    const { totalHours, totalAmount } = calculateFee(activeRecord.entryTime, exitTime);
    await ParkingRecord.updateExit({ recordId: activeRecord.recordId, exitTime, totalHours, totalAmount });
    res.json({ recordId: activeRecord.recordId, exitTime, totalHours, totalAmount });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Manager: View active parked vehicles
router.get('/active', authenticate, authorize(['ParkingManager']), async (req, res) => {
  try {
    const active = await ParkingRecord.findAllActive();
    res.json(active);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;