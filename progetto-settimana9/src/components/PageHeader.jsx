import { Dropdown } from 'react-bootstrap'
import { BsGridFill, BsGrid3X3GapFill } from 'react-icons/bs'

// la riga sotto la navbar: "TV Shows", menu Genres e le due icone a griglia
function PageHeader() {
  return (
    <div className="d-flex justify-content-between align-items-center my-4">
      <div className="d-flex align-items-center gap-4">
        <h2 className="mb-0">TV Shows</h2>

        <Dropdown>
          <Dropdown.Toggle variant="outline-light" size="sm" className="rounded-0">
            Genres
          </Dropdown.Toggle>
          <Dropdown.Menu data-bs-theme="dark">
            <Dropdown.Item href="#">Comedy</Dropdown.Item>
            <Dropdown.Item href="#">Drama</Dropdown.Item>
            <Dropdown.Item href="#">Thriller</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </div>

      <div className="d-flex gap-4">
        <BsGridFill size={20} />
        <BsGrid3X3GapFill size={20} />
      </div>
    </div>
  )
}

export default PageHeader
