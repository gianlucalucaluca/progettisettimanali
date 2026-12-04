import { Container, Row, Col, Button } from 'react-bootstrap'
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'

// le 4 colonne di link: un array per colonna
const columns = [
  ['Audio and Subtitles', 'Media Center', 'Privacy', 'Contact us'],
  ['Audio Description', 'Investor Relations', 'Legal Notices'],
  ['Help Center', 'Jobs', 'Cookie Preferences'],
  ['Gift Cards', 'Terms of Use', 'Corporate Information'],
]

function MyFooter() {
  return (
    <footer className="netflix-footer py-5">
      <Container style={{ maxWidth: '900px' }}>
        {/* icone social */}
        <div className="d-flex gap-3 mb-3 fs-5">
          <FaFacebook />
          <FaInstagram />
          <FaTwitter />
          <FaYoutube />
        </div>

        {/* 4 colonne di link: map sulle colonne, poi map sui link di ogni colonna */}
        <Row>
          {columns.map((links, index) => (
            <Col xs={6} md={3} key={index}>
              {links.map((link) => (
                <p key={link} className="mb-2">
                  <a href="#">{link}</a>
                </p>
              ))}
            </Col>
          ))}
        </Row>

        <Button variant="outline-secondary" size="sm" className="rounded-0 my-3">
          Service Code
        </Button>

        <p className="small mb-0">© 1997-{new Date().getFullYear()} Netflix, Inc.</p>
      </Container>
    </footer>
  )
}

export default MyFooter
