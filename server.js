const express = require('express');
const path = require('path');
const db = require('./services/firebase.service');
const pool = require('./services/mysql.service');

const PORT = 5000;
const api = express();

api.use(express.json());
api.use(express.static(path.join(__dirname, 'public')));

api.get('/api/firestore/rawdata', async (req, res) => {
  try {
    const snapshot = await db.collection('rawData').get();
    const records = snapshot.docs.map((doc) => ({ firestoreId: doc.id, ...doc.data() }));
    res.json({ count: records.length, records });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

api.get('/api/mysql/bands', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM bands ORDER BY band_id');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

api.get('/api/mysql/venues', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM venues ORDER BY venue_id');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

api.get('/api/mysql/events', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM events ORDER BY event_id');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

api.get('/api/mysql/event-bands', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM event_bands ORDER BY event_id, band_id');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

api.get('/api/mysql/persons', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM persons ORDER BY person_id');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

api.get('/api/mysql/attendances', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM attendances ORDER BY attendance_id');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

api.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});