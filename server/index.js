const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const notes = [];
app.get('/api/notes', (req, res) => res.json(notes));
app.post('/api/notes', (req, res) => { notes.push({ ...req.body, id: String(notes.length + 1) }); res.status(201).json(notes[notes.length - 1]); });
app.listen(4000, () => console.log('api 4000'));
