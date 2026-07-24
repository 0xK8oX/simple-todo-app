# Simple Todo App

A clean, simple todo web app that supports:

- Adding todos
- Toggling complete/incomplete
- Deleting todos
- Persisting state across reloads via `localStorage`

## Files

- `index.html` — App markup
- `styles.css` — App styles
- `app.js` — App logic and persistence

## Development

Open `index.html` in a browser, or serve the directory with any static server.

## Deploy

```bash
npm install
npx wrangler pages deploy . --project-name=simple-todo-app --branch=main
```
