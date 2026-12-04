import { Navbar, Nav, Container, Form } from 'react-bootstrap'
import { FaBell, FaUser } from 'react-icons/fa'

function MyNavbar() {
  return (
    <Navbar expand="lg" data-bs-theme="dark" className="netflix-navbar py-3">
      <Container fluid className="px-4">
        <Navbar.Brand href="#" className="netflix-logo">
          NETFLIX
        </Navbar.Brand>

        {/* il bottone "hamburger" che compare sugli schermi piccoli */}
        <Navbar.Toggle aria-controls="menu-principale" />

        <Navbar.Collapse id="menu-principale">
          {/* link a sinistra */}
          <Nav className="me-auto fw-bold">
            <Nav.Link href="#">Home</Nav.Link>
            <Nav.Link href="#" active>
              TV Shows
            </Nav.Link>
            <Nav.Link href="#">Movies</Nav.Link>
            <Nav.Link href="#">Recently Added</Nav.Link>
            <Nav.Link href="#">My List</Nav.Link>
          </Nav>

          {/* parte destra: ricerca, KIDS, icone */}
          <div className="d-flex align-items-center gap-3">
            <Form.Control
              type="search"
              size="sm"
              placeholder="Cerca e premi Invio"
              className="search-input"
            />
            <span className="small fw-bold">KIDS</span>
            <FaBell size={18} />
            <FaUser size={18} />
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default MyNavbar
