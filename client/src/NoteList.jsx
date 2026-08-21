export default function NoteList({ notes, onEdit, onDelete }) {
  return (
    <ul>
      {notes.map((note) => (
        <li key={note.id}>
          <b>{note.title}</b>
          <p>{note.content}</p>
          <small>{note.createdAt}</small>
          <br />
          <button onClick={() => onEdit(note.id)}>Edit</button>
          <button onClick={() => onDelete(note.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
