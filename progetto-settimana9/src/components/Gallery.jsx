import { Component } from 'react'
import { Row, Col, Spinner, Alert } from 'react-bootstrap'
import { omdbUrl, checkOmdb } from '../utils/omdb'

// Gallery riceve 2 props da App:
//   title -> il titolo scritto sopra la riga (es. "Harry Potter")
//   query -> la parola da cercare su OMDb (es. "harry potter")
class Gallery extends Component {
  // lo state è la "scatola" con i dati che cambiano nel tempo
  state = {
    movies: [], // all'inizio nessun film
    isLoading: true, // all'inizio sta caricando
    error: null, // all'inizio nessun errore
  }

  // parte UNA volta, appena la galleria compare nella pagina
  componentDidMount() {
    // il "telecomando" per annullare il fetch se serve
    this.controller = new AbortController()
    this.fetchMovies()
  }

  // parte quando la galleria sparisce dalla pagina: annulla il fetch ancora in corso
  componentWillUnmount() {
    this.controller.abort()
  }

  fetchMovies = async () => {
    try {
      const response = await fetch(omdbUrl({ s: this.props.query }), {
        signal: this.controller.signal,
      })
      const data = checkOmdb(await response.json())

      // i film stanno in data.Search (non in data!)
      // tengo solo quelli con un poster e ne prendo i primi 6
      const movies = data.Search.filter((movie) => movie.Poster !== 'N/A').slice(0, 6)

      this.setState({ movies: movies, isLoading: false })
    } catch (error) {
      // se l'ho annullato io, non è un vero errore: esco senza fare nulla
      if (error.name === 'AbortError') return
      this.setState({ error: error.message, isLoading: false })
    }
  }

  render() {
    return (
      <section className="mb-4">
        <h4>{this.props.title}</h4>

        {/* EXTRA: loader mentre aspetto la risposta */}
        {this.state.isLoading && (
          <div className="text-center py-5">
            <Spinner animation="border" variant="danger" />
          </div>
        )}

        {/* EXTRA: messaggio se qualcosa è andato storto */}
        {this.state.error && (
          <Alert variant="danger">
            Impossibile caricare "{this.props.title}": {this.state.error}
          </Alert>
        )}

        {/* la riga di poster: 2 per riga su telefono, 3 su tablet, 6 su computer */}
        <Row className="g-2">
          {this.state.movies.map((movie) => (
            <Col xs={6} md={4} lg={2} key={movie.imdbID}>
              <img src={movie.Poster} alt={movie.Title} className="poster" />
            </Col>
          ))}
        </Row>
      </section>
    )
  }
}

export default Gallery
