import { useEffect, useState } from 'react';
import NoteForm from './NoteForm.jsx';
import NoteList from './NoteList.jsx';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    load();
  }, []);

  function load() {
    fetch('/notes')
      .then((res) => res.json())
      .then(setNotes);
  }

  async function save(note) {
    await fetch(editingId ? `/notes/${editingId}` : '/notes', {
      method: editingId ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(note),
    });

    setEditingId(null);
    load();
  }

  async function remove(id) {
    await fetch(`/notes/${id}`, { method: 'DELETE' });

    if (editingId === id) setEditingId(null);
    load();
  }

  return (
    <div>
      <h1>Notes</h1>

      <NoteForm
        key={editingId}
        note={notes.find((n) => n.id === editingId)}
        onSubmit={save}
      />

      <NoteList notes={notes} onEdit={setEditingId} onDelete={remove} />
    </div>
  );
}
