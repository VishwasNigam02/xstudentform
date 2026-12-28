# Student Registration Form

A React form that checks every field and shows what to fix right below it.

**Live demo:** https://xstudentform-ruddy.vercel.app

## Features

- Name, username, college and address are required.
- The username may not contain uppercase letters.
- The email address must have a valid format, such as `student@example.com`.
- The password needs at least 8 characters.
- After a failed attempt, the first field to fix gets the focus, and each error disappears as soon as its field is valid.
- Works on phones, tablets and desktops, and with a keyboard or screen reader.

This is a practice project without a server. Nothing you enter is sent or saved.

## Built with

- React 18 (function component and `useState`)
- Create React App
- Plain CSS

## Run it locally

You need [Node.js](https://nodejs.org) 18 or later.

```bash
git clone https://github.com/VishwasNigam02/xstudentform.git
cd xstudentform
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build, run `npm run build`.

## How it works

- `FIELDS` in `src/App.js` lists the six inputs, so the form is one loop instead of six copies of the same markup.
- `formData` and `errors` are objects in state, with one key per field.
- `validateField` holds every rule. It runs for all fields on submit, and for a field with an error each time it changes.
- `src/App.css` holds the styles.
