const express = require('express');

const app = express();
app.use(express.json());
app.use(express.static('public'));

app.use((req, res, next) => {
  res.on('finish', () => {
    const body = req.body ? JSON.stringify(req.body) : '';
    console.log(req.method, req.url, res.statusCode, body);
  });
  next();
});

const notes = [];
let nextId = 1;

app.get('/notes', (req, res) => {
  res.json(notes);
});

app.get('/notes/:id', (req, res) => {
  const note = notes.find((n) => n.id === Number(req.params.id));
  if (!note) return res.status(404).json({ error: 'Note not found' });
  res.json(note);
});

app.post('/notes', (req, res) => {
  const { title, content } = req.body;
  if (!title) return res.status(400).json({ error: 'title is required' });

  const note = {
    id: nextId++,
    title,
    content: content || '',
    createdAt: new Date().toISOString(),
  };
  notes.push(note);
  res.status(201).json(note);
});

app.put('/notes/:id', (req, res) => {
  const note = notes.find((n) => n.id === Number(req.params.id));
  if (!note) return res.status(404).json({ error: 'Note not found' });

  note.title = req.body.title;
  note.content = req.body.content;
  res.json(note);
});

app.delete('/notes/:id', (req, res) => {
  const index = notes.findIndex((n) => n.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Note not found' });

  notes.splice(index, 1);
  res.status(204).end();
});

app.listen(3000, () => {
  console.log('Server listening on http://localhost:3000');
});
