const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'progress.json');

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

function readData() {
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// Get all data
app.get('/api/data', (req, res) => {
  res.json(readData());
});

// Update profile
app.post('/api/profile', (req, res) => {
  const data = readData();
  data.profile = { ...data.profile, ...req.body };
  if (!data.profile.programStart) data.profile.programStart = new Date().toISOString().split('T')[0];
  writeData(data);
  res.json(data.profile);
});

// Log weight
app.post('/api/weight', (req, res) => {
  const data = readData();
  const { weight, date, notes } = req.body;
  const heightM = data.profile.heightCm / 100;
  const bmi = parseFloat((weight / (heightM * heightM)).toFixed(1));
  const entry = { id: Date.now(), date: date || new Date().toISOString().split('T')[0], weight: parseFloat(weight), bmi, notes: notes || '' };
  // Remove existing entry for same date, keep latest
  data.weightLog = data.weightLog.filter(e => e.date !== entry.date);
  data.weightLog.push(entry);
  data.weightLog.sort((a, b) => new Date(a.date) - new Date(b.date));
  writeData(data);
  res.json(entry);
});

// Delete weight entry
app.delete('/api/weight/:id', (req, res) => {
  const data = readData();
  data.weightLog = data.weightLog.filter(e => e.id !== parseInt(req.params.id));
  writeData(data);
  res.json({ ok: true });
});

// Log workout
app.post('/api/workout', (req, res) => {
  const data = readData();
  const { date, day, exercises, duration, notes } = req.body;
  const wDate = date || new Date().toISOString().split('T')[0];
  data.workoutLog = data.workoutLog.filter(e => e.date !== wDate);
  const entry = { id: Date.now(), date: wDate, day, exercises, duration: duration || 60, notes: notes || '', completedAt: new Date().toISOString() };
  data.workoutLog.push(entry);
  data.workoutLog.sort((a, b) => new Date(a.date) - new Date(b.date));
  writeData(data);
  res.json(entry);
});

// Add note
app.post('/api/note', (req, res) => {
  const data = readData();
  const entry = { id: Date.now(), date: new Date().toISOString().split('T')[0], text: req.body.text, timestamp: new Date().toISOString() };
  data.notes.unshift(entry);
  if (data.notes.length > 50) data.notes = data.notes.slice(0, 50);
  writeData(data);
  res.json(entry);
});

// Delete note
app.delete('/api/note/:id', (req, res) => {
  const data = readData();
  data.notes = data.notes.filter(n => n.id !== parseInt(req.params.id));
  writeData(data);
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`\n🏋️  FITNESS TRACKER running at http://localhost:${PORT}\n`);
});
