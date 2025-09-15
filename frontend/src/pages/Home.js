import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{ marginTop: '76px' }}>
      {/* Hero Section */}
      <section className="hero-section">
        <Container>
          <Row>
            <Col lg={8} className="mx-auto">
              <h1>G-Scores</h1>
              <p>
                Hệ thống tra cứu điểm thi THPT Quốc Gia 2024
                <br />
                Tra cứu nhanh chóng, chính xác và miễn phí
              </p>
              <Link to="/lookup">
                <Button variant="primary" size="lg">
                  Tra cứu điểm ngay
                </Button>
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="fw-bold">Tính năng nổi bật</h2>
              <p className="text-muted">Khám phá các tính năng hữu ích của G-Scores</p>
            </Col>
          </Row>
          
          <Row>
            <Col md={4} className="mb-4">
              <Card className="feature-card text-center p-4">
                <Card.Body>
                  <div className="feature-icon">🔍</div>
                  <Card.Title>Tra cứu điểm</Card.Title>
                  <Card.Text>
                    Tra cứu điểm thi nhanh chóng bằng số báo danh. 
                    Xem chi tiết điểm từng môn học.
                  </Card.Text>
                  <Link to="/lookup">
                    <Button variant="outline-primary">Tra cứu ngay</Button>
                  </Link>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={4} className="mb-4">
              <Card className="feature-card text-center p-4">
                <Card.Body>
                  <div className="feature-icon">📊</div>
                  <Card.Title>Báo cáo thống kê</Card.Title>
                  <Card.Text>
                    Xem thống kê phân bố điểm theo 4 mức độ
                    cho tất cả các môn học.
                  </Card.Text>
                  <Link to="/reports">
                    <Button variant="outline-primary">Xem báo cáo</Button>
                  </Link>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={4} className="mb-4">
              <Card className="feature-card text-center p-4">
                <Card.Body>
                  <div className="feature-icon">🏆</div>
                  <Card.Title>Top 10 khối A</Card.Title>
                  <Card.Text>
                    Danh sách 10 thí sinh có điểm cao nhất 
                    khối A (Toán, Lý, Hóa).
                  </Card.Text>
                  <Link to="/top-students">
                    <Button variant="outline-primary">Xem top 10</Button>
                  </Link>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Stats Section */}
      <section className="py-5 bg-light">
        <Container>
          <Row className="text-center">
            <Col md={3} className="mb-3">
              <h3 className="text-primary fw-bold">1M+</h3>
              <p className="text-muted">Thí sinh tham gia</p>
            </Col>
            <Col md={3} className="mb-3">
              <h3 className="text-primary fw-bold">9</h3>
              <p className="text-muted">Môn thi</p>
            </Col>
            <Col md={3} className="mb-3">
              <h3 className="text-primary fw-bold">63</h3>
              <p className="text-muted">Tỉnh thành</p>
            </Col>
            <Col md={3} className="mb-3">
              <h3 className="text-primary fw-bold">100%</h3>
              <p className="text-muted">Miễn phí</p>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
}

export default Home;