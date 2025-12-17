require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./config/db');

const app = express();

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Test DB connection
db.getConnection((err, connection) => {
  if (err) {
    console.error('MySQL connection error:', err);
  } else {
    console.log('Connected to database', connection.threadId);
    connection.release();
  }
});

// Routes
//app.use('/api/auth', require('./routes/auth'));
//app.use('/api/parking', require('./routes/parking'));
//app.use('/api/vehicle', require('./routes/vehicle'));
//app.use('/api/reports', require('./routes/reports'));

// Health
app.get('/', (req, res) => res.json({ message: 'Nyabugogo Smart Complex API running' }));

const PORT = process.env.PORT || 2000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
