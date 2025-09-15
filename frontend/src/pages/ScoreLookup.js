import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { studentService, SUBJECTS } from '../services/api';

function ScoreLookup() {
  const [sbd, setSbd] = useState('');
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!sbd.trim()) {
      setError('Vui lòng nhập số báo danh');
      return;
    }

    setLoading(true);
    setError('');
    setStudent(null);

    try {
      const result = await studentService.getStudent(sbd.trim());
      setStudent(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const renderScore = (score) => {
    if (score === null || score === undefined) {
      return <span className="text-muted">--</span>;
    }
    return <span className="score">{score.toFixed(2)}</span>;
  };

  const calculateGroupScores = (student) => {
    if (!student) return {};
    
    const scores = {
      A: null, // Toán, Lý, Hóa
      A1: null, // Toán, Lý, Anh
      B: null, // Toán, Hóa, Sinh
      C: null, // Văn, Sử, Địa
      D: null, // Văn, Toán, Anh
    };

    // Khối A: Toán + Lý + Hóa
    if (student.toan && student.vat_li && student.hoa_hoc) {
      scores.A = student.toan + student.vat_li + student.hoa_hoc;
    }

    // Khối A1: Toán + Lý + Anh
    if (student.toan && student.vat_li && student.ngoai_ngu) {
      scores.A1 = student.toan + student.vat_li + student.ngoai_ngu;
    }

    // Khối B: Toán + Hóa + Sinh
    if (student.toan && student.hoa_hoc && student.sinh_hoc) {
      scores.B = student.toan + student.hoa_hoc + student.sinh_hoc;
    }

    // Khối C: Văn + Sử + Địa
    if (student.ngu_van && student.lich_su && student.dia_li) {
      scores.C = student.ngu_van + student.lich_su + student.dia_li;
    }

    // Khối D: Văn + Toán + Anh
    if (student.ngu_van && student.toan && student.ngoai_ngu) {
      scores.D = student.ngu_van + student.toan + student.ngoai_ngu;
    }

    return scores;
  };

  const groupScores = calculateGroupScores(student);

  return (
    <div style={{ marginTop: '100px', minHeight: '80vh' }}>
      <Container>
        <Row>
          <Col lg={8} className="mx-auto">
            <div className="text-center mb-4">
              <h2 className="fw-bold text-primary">Tra cứu điểm thi</h2>
              <p className="text-muted">Nhập số báo danh để tra cứu kết quả thi THPT Quốc Gia 2024</p>
            </div>

            {/* Form tra cứu */}
            <Card className="score-card">
              <Card.Body>
                <Form onSubmit={handleSubmit}>
                  <Row className="align-items-end">
                    <Col md={8}>
                      <Form.Group>
                        <Form.Label className="fw-semibold">Số báo danh</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Nhập số báo danh (VD: 01234567)"
                          value={sbd}
                          onChange={(e) => setSbd(e.target.value)}
                          disabled={loading}
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Button 
                        type="submit" 
                        variant="primary" 
                        className="w-100"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <Spinner
                              as="span"
                              animation="border"
                              size="sm"
                              role="status"
                              className="me-2"
                            />
                            Đang tra cứu...
                          </>
                        ) : (
                          'Tra cứu'
                        )}
                      </Button>
                    </Col>
                  </Row>
                </Form>
              </Card.Body>
            </Card>

            {/* Error message */}
            {error && (
              <Alert variant="danger" className="mt-3">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                {error}
              </Alert>
            )}

            {/* Kết quả */}
            {student && (
              <>
                {/* Thông tin cơ bản */}
                <Card className="score-card">
                  <Card.Body>
                    <Card.Title className="text-primary mb-3">
                      📋 Thông tin thí sinh
                    </Card.Title>
                    <Row>
                      <Col md={6}>
                        <p><strong>Số báo danh:</strong> {student.sbd}</p>
                      </Col>
                      <Col md={6}>
                        <p><strong>Mã ngoại ngữ:</strong> {student.ma_ngoai_ngu || 'N/A'}</p>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>

                {/* Điểm từng môn */}
                <Card className="score-card">
                  <Card.Body>
                    <Card.Title className="text-primary mb-3">
                      📊 Điểm các môn thi
                    </Card.Title>
                    <div className="score-grid">
                      {Object.entries(SUBJECTS).map(([key, label]) => (
                        <div key={key} className="score-item">
                          <h6>{label}</h6>
                          {renderScore(student[key])}
                        </div>
                      ))}
                    </div>
                  </Card.Body>
                </Card>

                {/* Điểm khối */}
                <Card className="score-card">
                  <Card.Body>
                    <Card.Title className="text-primary mb-3">
                      🎯 Điểm theo khối thi
                    </Card.Title>
                    <div className="score-grid">
                      <div className="score-item">
                        <h6>Khối A (Toán, Lý, Hóa)</h6>
                        {groupScores.A ? (
                          <span className="score">{groupScores.A.toFixed(2)}</span>
                        ) : (
                          <span className="text-muted">--</span>
                        )}
                      </div>
                      <div className="score-item">
                        <h6>Khối A1 (Toán, Lý, Anh)</h6>
                        {groupScores.A1 ? (
                          <span className="score">{groupScores.A1.toFixed(2)}</span>
                        ) : (
                          <span className="text-muted">--</span>
                        )}
                      </div>
                      <div className="score-item">
                        <h6>Khối B (Toán, Hóa, Sinh)</h6>
                        {groupScores.B ? (
                          <span className="score">{groupScores.B.toFixed(2)}</span>
                        ) : (
                          <span className="text-muted">--</span>
                        )}
                      </div>
                      <div className="score-item">
                        <h6>Khối C (Văn, Sử, Địa)</h6>
                        {groupScores.C ? (
                          <span className="score">{groupScores.C.toFixed(2)}</span>
                        ) : (
                          <span className="text-muted">--</span>
                        )}
                      </div>
                      <div className="score-item">
                        <h6>Khối D (Văn, Toán, Anh)</h6>
                        {groupScores.D ? (
                          <span className="score">{groupScores.D.toFixed(2)}</span>
                        ) : (
                          <span className="text-muted">--</span>
                        )}
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default ScoreLookup;