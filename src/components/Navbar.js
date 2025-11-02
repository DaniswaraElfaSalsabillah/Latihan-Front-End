import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar as RBNavbar, Container, Nav, Button } from 'react-bootstrap';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <RBNavbar bg="dark" variant="dark" expand="md" className="mb-3">
      <Container>
        <RBNavbar.Brand as={Link} to="/">
          Latihan-Frontend
        </RBNavbar.Brand>
        <RBNavbar.Toggle aria-controls="basic-navbar-nav" />
        <RBNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/dashboard">Dashboard</Nav.Link>
          </Nav>
          <Nav>
            {!token ? (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/register">Register</Nav.Link>
              </>
            ) : (
              <Button variant="outline-light" size="sm" onClick={handleLogout}>Logout</Button>
            )}
          </Nav>
        </RBNavbar.Collapse>
      </Container>
    </RBNavbar>
  );
}
