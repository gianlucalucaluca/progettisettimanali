// indirizzo base di OMDb (https, così funziona anche online)
const OMDB_URL = 'https://www.omdbapi.com/'

// costruisce l'indirizzo completo:
// omdbUrl({ s: 'star wars' }) -> https://www.omdbapi.com/?apikey=LA-CHIAVE&s=star+wars
// la chiave arriva dal file .env.local (variabile VITE_OMDB_KEY)
export const omdbUrl = (params) =>
  `${OMDB_URL}?${new URLSearchParams({ apikey: import.meta.env.VITE_OMDB_KEY, ...params })}`

// OMDb risponde 200 anche quando non trova nulla: l'errore è nel campo Response
export const checkOmdb = (data) => {
  if (data.Response === 'False') throw new Error(data.Error)
  return data
}
