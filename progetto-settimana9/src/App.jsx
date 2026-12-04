import { Container } from 'react-bootstrap'
import MyNavbar from './components/MyNavbar'
import PageHeader from './components/PageHeader'
import Gallery from './components/Gallery'
import MyFooter from './components/MyFooter'

// App è la "scatola grande": mette in fila i pezzi della pagina, dall'alto in basso
function App() {
  return (
    <>
      <MyNavbar />

      <Container fluid className="px-4">
        <PageHeader />

        {/* stessa galleria, usata 3 volte: cambiano solo le props */}
        <Gallery title="Harry Potter" query="harry potter" />
        <Gallery title="Avengers" query="avengers" />
        <Gallery title="Star Wars" query="star wars" />
      </Container>

      <MyFooter />
    </>
  )
}

export default App
