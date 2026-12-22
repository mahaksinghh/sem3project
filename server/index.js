require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  subject: { type: String, default: 'General' },
  done: { type: Boolean, default: false }
}, { timestamps: true });
const Task = mongoose.model('Task', taskSchema);

let memoryTasks = [
  { _id: '1', title: 'Revise JavaScript fundamentals', subject: 'Web Development', done: true },
  { _id: '2', title: 'Build Express API routes', subject: 'FSD Training', done: false },
  { _id: '3', title: 'Practice MongoDB queries', subject: 'Database', done: false }
];
let databaseReady = false;

mongoose.connect(process.env.MONGODB_URI || '')
  .then(() => { databaseReady = true; console.log('MongoDB connected'); })
  .catch(() => console.log('MongoDB not connected; using demo memory data'));

app.get('/api/health', (req, res) => res.json({ ok: true, database: databaseReady ? 'mongodb' : 'memory' }));
app.get('/api/tasks', async (req, res) => {
  if (databaseReady) return res.json(await Task.find().sort({ createdAt: -1 }));
  res.json(memoryTasks);
});
app.post('/api/tasks', async (req, res) => {
  const { title, subject } = req.body;
  if (!title?.trim()) return res.status(400).json({ message: 'Title is required' });
  if (databaseReady) return res.status(201).json(await Task.create({ title, subject }));
  const task = { _id: Date.now().toString(), title: title.trim(), subject: subject?.trim() || 'General', done: false };
  memoryTasks = [task, ...memoryTasks];
  res.status(201).json(task);
});
app.patch('/api/tasks/:id', async (req, res) => {
  if (databaseReady) return res.json(await Task.findByIdAndUpdate(req.params.id, req.body, { new: true }));
  memoryTasks = memoryTasks.map(t => t._id === req.params.id ? { ...t, ...req.body } : t);
  res.json(memoryTasks.find(t => t._id === req.params.id));
});
app.delete('/api/tasks/:id', async (req, res) => {
  if (databaseReady) await Task.findByIdAndDelete(req.params.id);
  else memoryTasks = memoryTasks.filter(t => t._id !== req.params.id);
  res.status(204).end();
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`StudyTrack API running on http://localhost:${port}`));
