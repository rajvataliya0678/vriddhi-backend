const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(helmet());
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    service: 'Vriddhi Backend API Server',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

// Follow-up Schedule Helper API
app.get('/api/followup/schedule', (req, res) => {
  const schedule = [
    { day: 1, type: 'daily', title: 'Customer Story & WHY' },
    { day: 2, type: 'daily', title: 'Daily Routine Diagnosis' },
    { day: 3, type: 'daily', title: 'Food & Craving Diagnosis' },
    { day: 4, type: 'daily', title: 'Motivation & Mindset' },
    { day: 5, type: 'daily', title: 'Personal Connection' },
    { day: 6, type: 'daily', title: 'Result & Recognition' },
    { day: 7, type: 'daily', title: 'Reference Discovery' },
    { day: 8, type: 'daily', title: 'Coach Personality Discovery' },
    { day: 9, type: 'daily', title: 'Future Vision & Coach Interest' },
    { day: 10, type: 'daily', title: 'Journey Review & Next Step' },
    { day: 13, type: '3-day', title: '3-Day Ongoing Maintenance Check-in' },
    { day: 16, type: '3-day', title: '3-Day Ongoing Maintenance Check-in' },
  ];
  res.json({ schedule });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Vriddhi Backend Server running on port ${PORT}`);
});
