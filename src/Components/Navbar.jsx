// src/components/Navbar.jsx
// ===================================
import { Container, Nav, Navbar as BSNavbar } from 'react-bootstrap';

function Navbar() {
  return (
    <BSNavbar bg="white" className="shadow-sm border-bottom">
      <Container fluid className="justify-content-center">
        <div className="center-navbar-wrapper">
          <BSNavbar.Brand href="#home" className="fw-bold">
            <span className="brand-icon">🧮</span> CheatBox
          </BSNavbar.Brand>
          <BSNavbar.Toggle aria-controls="basic-navbar-nav" />
          <BSNavbar.Collapse id="basic-navbar-nav">
            <Nav>
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#about">About</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
          </BSNavbar.Collapse>
        </div>
      </Container>
    </BSNavbar>
  );
}

export default Navbar;