# Netflix in React

Progetto settimanale S9L5 (Unit 3, Week 9) di Epicode: la homepage di Netflix rifatta in React con Vite.
I film vengono caricati da [OMDb API](https://www.omdbapi.com/).

## Cosa c'è

- Navbar, intestazione "TV Shows" e footer come componenti React
- 3 gallerie (Harry Potter, Avengers, Star Wars) che caricano i film da OMDb all'apertura della pagina
- Extra: spinner durante il caricamento e messaggio in caso di errore

## Come avviarlo

1. Installa i pacchetti:
   ```
   npm install
   ```
2. Crea un file `.env.local` nella cartella del progetto, accanto a `package.json`, con la tua chiave OMDb (si ottiene gratis su omdbapi.com e va attivata dal link nell'email):
   ```
   VITE_OMDB_KEY=la-tua-chiave
   ```
3. Avvia il progetto:
   ```
   npm run dev
   ```
4. Apri nel browser l'indirizzo che compare nel terminale (di solito `http://localhost:5173`).

## Tecnologie

React · Vite · React-Bootstrap · react-icons · OMDb API