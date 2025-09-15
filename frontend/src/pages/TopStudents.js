import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Spinner, Alert, Badge } from 'react-bootstrap';
import { studentService } from '../services/api';

function TopStudents() {
  const [topStudents, setTopStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadTopStudents();
  }, []);

  const loadTopStudents = async () => {
    try {
      setLoading(true);
      const data = await studentService.getTop10A();
      setTopStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getRankBadge = (index) => {
    const rank = index + 1;
    if (rank === 1) return <Badge className="rank-badge" style={{background: 'linear-gradient(135deg, #ffd700, #ffed4a)'}}>🥇 #{rank}</Badge>;
    if (rank === 2) return <Badge className="rank-badge" style={{background: 'linear-gradient(135deg, #c0c0c0, #e5e5e5)'}}>🥈 #{rank}</Badge>;
    if (rank === 3) return <Badge className="rank-badge" style={{background: 'linear-gradient(135deg, #cd7f32, #deb887)'}}>🥉 #{rank}</Badge>;
    return <Badge className="rank-badge" style={{background: 'linear-gradient(135deg, #667eea, #764ba2)', color: 'white'}}>#{rank}</Badge>;
  };

  const getScoreColor = (score) => {
    if (score >= 27) return '#28a745'; // Green for excellent
    if (score >= 24) return '#ffc107'; // Yellow for good  
    if (score >= 21) return '#fd7e14'; // Orange for average
    return '#dc3545'; // Red for below average
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <Spinner animation="border" role="status" variant="primary">
          <span className="visually-hidden">Đang tải...</span>
        </Spinner>
        <p className="mt-3">Đang tải danh sách top 10...</p>
      </div>
    );
  }

  if (error) {
    return (
      <Container style={{ marginTop: '100px' }}>
        <Alert variant="danger">
          <Alert.Heading>Có lỗi xảy ra</Alert.Heading>
          <p>{error}</p>
        </Alert>
      </Container>
    );
  }

  return (
    <div style={{ marginTop: '100px', minHeight: '80vh' }}>
      <Container>
        <Row>
          <Col lg={10} className="mx-auto">
            <div className="text-center mb-4">
              <h2 className="fw-bold text-primary">🏆 Top 10 Khối A</h2>
              <p className="text-muted">
                10 thí sinh có tổng điểm cao nhất khối A (Toán + Lý + Hóa)
              </p>
            </div>

            {/* Thông tin khối A */}
            <Card className="score-card mb-4">
              <Card.Body className="text-center">
                <h5 className="text-primary mb-3">📚 Thông tin khối A</h5>
                <Row>
                  <Col md={4}>
                    <div className="feature-icon" style={{fontSize: '2rem'}}>📐</div>
                    <h6>Toán học</h6>
                    <p className="text-muted small">Môn thi bắt buộc</p>
                  </Col>
                  <Col md={4}>
                    <div className="feature-icon" style={{fontSize: '2rem'}}>⚡</div>
                    <h6>Vật lý</h6>
                    <p className="text-muted small">Môn thi chuyên ngành</p>
                  </Col>
                  <Col md={4}>
                    <div className="feature-icon" style={{fontSize: '2rem'}}>🧪</div>
                    <h6>Hóa học</h6>
                    <p className="text-muted small">Môn thi chuyên ngành</p>
                  </Col>
                </Row>
              </Card.Body>
            </Card>

            {/* Danh sách top 10 */}
            {topStudents.length > 0 ? (
              <Row>
                {topStudents.map((student, index) => (
                  <Col key={student.sbd} lg={6} className="mb-3">
                    <Card className="top-student-card h-100">
                      <Card.Body>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          {getRankBadge(index)}
                          <div className="text-end">
                            <h5 
                              className="mb-0 fw-bold" 
                              style={{color: getScoreColor(student.total)}}
                            >
                              {student.total.toFixed(2)} điểm
                            </h5>
                            <small className="text-muted">Tổng điểm 3 môn</small>
                          </div>
                        </div>
                        
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <h6 className="mb-1">SBD: {student.sbd}</h6>
                            <small className="text-muted">
                              Điểm trung bình: {(student.total / 3).toFixed(2)}
                            </small>
                          </div>
                          
                          <div className="text-end">
                            {index < 3 && (
                              <span className="badge bg-warning text-dark">
                                Thí sinh xuất sắc
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="mt-3">
                          <div className="progress" style={{height: '8px'}}>
                            <div 
                              className="progress-bar" 
                              role="progressbar" 
                              style={{
                                width: `${(student.total / 30) * 100}%`,
                                backgroundColor: getScoreColor(student.total)
                              }}
                              aria-valuenow={student.total} 
                              aria-valuemin="0" 
                              aria-valuemax="30"
                            ></div>
                          </div>
                          <div className="d-flex justify-content-between mt-1">
                            <small className="text-muted">0</small>
                            <small className="text-muted">30 điểm</small>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            ) : (
              <Card className="score-card text-center">
                <Card.Body>
                  <div className="feature-icon" style={{fontSize: '3rem', color: '#6c757d'}}>📊</div>
                  <h5 className="text-muted">Chưa có dữ liệu</h5>
                  <p className="text-muted">Danh sách top 10 sẽ được cập nhật sau khi có dữ liệu</p>
                </Card.Body>
              </Card>
            )}

            {/* Thống kê tổng quan */}
            {topStudents.length > 0 && (
              <Card className="score-card mt-4">
                <Card.Body>
                  <h5 className="text-primary mb-3">📊 Thống kê tổng quan</h5>
                  <Row>
                    <Col md={3} className="text-center">
                      <h4 className="text-primary fw-bold">
                        {Math.max(...topStudents.map(s => s.total)).toFixed(2)}
                      </h4>
                      <p className="text-muted small">Điểm cao nhất</p>
                    </Col>
                    <Col md={3} className="text-center">
                      <h4 className="text-info fw-bold">
                        {(topStudents.reduce((sum, s) => sum + s.total, 0) / topStudents.length).toFixed(2)}
                      </h4>
                      <p className="text-muted small">Điểm trung bình top 10</p>
                    </Col>
                    <Col md={3} className="text-center">
                      <h4 className="text-warning fw-bold">
                        {Math.min(...topStudents.map(s => s.total)).toFixed(2)}
                      </h4>
                      <p className="text-muted small">Điểm thấp nhất top 10</p>
                    </Col>
                    <Col md={3} className="text-center">
                      <h4 className="text-success fw-bold">
                        {topStudents.filter(s => s.total >= 27).length}
                      </h4>
                      <p className="text-muted small">Thí sinh ≥ 27 điểm</p>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            )}

            {/* Lưu ý */}
            <Card className="mt-4" style={{backgroundColor: '#f8f9fa', border: 'none'}}>
              <Card.Body>
                <h6 className="text-primary mb-2">📝 Lưu ý:</h6>
                <ul className="small text-muted mb-0">
                  <li>Khối A bao gồm: Toán + Vật lý + Hóa học</li>
                  <li>Điểm tối đa mỗi môn: 10 điểm</li>
                  <li>Tổng điểm tối đa khối A: 30 điểm</li>
                  <li>Dữ liệu được cập nhật theo thời gian thực</li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default TopStudents;