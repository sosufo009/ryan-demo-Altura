import { useState } from 'react';

export default function NoteForm({ note, onSubmit }) {
  const [title, setTitle] = useState(note ? note.title : '');
  const [content, setContent] = useState(note ? note.content : '');

  async function handleSubmit(e) {
    e.preventDefault();
    await onSubmit({ title, content });

    setTitle('');
    setContent('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        required
      />
      <br />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Content"
      />
      <br />
      <button type="submit">{note ? 'Update' : 'Create'}</button>
    </form>
  );
}
