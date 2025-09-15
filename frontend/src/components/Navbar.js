import React from 'react';
import { Navbar as BSNavbar, Nav, Container } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  return (
    <BSNavbar bg="white" expand="lg" className="shadow-sm" fixed="top">
      <Container>
        <BSNavbar.Brand as={Link} to="/" className="fw-bold text-primary">
          📊 G-Scores
        </BSNavbar.Brand>
        
        <BSNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BSNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link 
              as={Link} 
              to="/" 
              className={location.pathname === '/' ? 'active' : ''}
            >
              Trang chủ
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/lookup"
              className={location.pathname === '/lookup' ? 'active' : ''}
            >
              Tra cứu điểm
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/reports"
              className={location.pathname === '/reports' ? 'active' : ''}
            >
              Báo cáo thống kê
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/top-students"
              className={location.pathname === '/top-students' ? 'active' : ''}
            >
              Top 10 khối A
            </Nav.Link>
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
}

export default Navbar;