import { body, validationResult } from 'express-validator';

export const validate = (validations) => {
  return async (req, res, next) => {
    await Promise.all(validations.map(validation => validation.run(req)));
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  };
};

export const registerValidation = [
  body('fullname').notEmpty().withMessage('Full name is required'),
  body('phone').notEmpty().withMessage('Phone is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').isIn(['ParkingManager', 'Driver']).withMessage('Role must be ParkingManager or Driver')
];

export const loginValidation = [
   body('fullname').notEmpty().withMessage('Full name is required'),
  body('password').notEmpty().withMessage('Password is required')
];

export const vehicleValidation = [
  body('platenumber').notEmpty().withMessage('Plate number is required'),
  body('vehicletype').notEmpty().withMessage('Vehicle type is required')
];

export const entryValidation = [
  body('platenumber').notEmpty().withMessage('Plate number is required')
];

export const exitValidation = [
  body('platenumber').notEmpty().withMessage('Plate number is required')
];