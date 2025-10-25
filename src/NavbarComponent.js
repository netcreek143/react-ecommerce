import { Navbar, Nav, Badge, Container } from 'react-bootstrap';

function NavbarComponent({ cartCount }) {
  return (
    <Navbar bg="primary" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand href="#home" className="fw-bold fs-3">PackMyCake</Navbar.Brand>
        <Nav className="ms-auto gap-3 fs-5">
          <Nav.Link href="#home">Home</Nav.Link>
          <Nav.Link href="#products">Products</Nav.Link>
          <Nav.Link href="#cart">
            Cart <Badge bg="light" text="dark" pill>{cartCount}</Badge>
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default NavbarComponent;
