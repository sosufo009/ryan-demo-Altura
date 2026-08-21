# Notes API

Express + React notes CRUD. Notes are kept in memory and reset when the server restarts.

## Run

```bash
pnpm install
pnpm build      # build the React app into public/
pnpm start      # http://localhost:3000
```

During development run the API and Vite separately:

```bash
pnpm start      # API on 3000
pnpm dev        # UI on 5173, proxies /notes to 3000
```

## Note

```json
{
  "id": 1,
  "title": "Sample Note",
  "content": "This is a sample note.",
  "createdAt": "2026-01-01T10:00:00Z"
}
```

## Endpoints

### POST /notes

Request body: `title` (required), `content` (optional, defaults to `""`).

```json
{ "title": "Sample Note", "content": "This is a sample note." }
```

- `201` the created note
- `400` `{ "error": "title is required" }`

### GET /notes

No request body.

- `200` array of notes, oldest first

### GET /notes/:id

No request body.

- `200` the note
- `404` `{ "error": "Note not found" }`

### PUT /notes/:id

Request body: `title`, `content`. Both fields are overwritten.

```json
{ "title": "Updated title", "content": "Updated content." }
```

- `200` the updated note
- `404` `{ "error": "Note not found" }`

### DELETE /notes/:id

No request body.

- `204` no content
- `404` `{ "error": "Note not found" }`
