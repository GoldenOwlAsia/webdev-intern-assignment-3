import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Spinner, Alert, Form } from 'react-bootstrap';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { reportService, SUBJECTS } from '../services/api';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

function Reports() {
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('toan');

  useEffect(() => {
    loadReportData();
  }, []);

  const loadReportData = async () => {
    try {
      setLoading(true);
      const data = await reportService.getReportLevels();
      setReportData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getChartColors = () => ({
    '>=8': '#28a745',    // Green for excellent
    '6-8': '#ffc107',    // Yellow for good
    '4-6': '#fd7e14',    // Orange for average
    '<4': '#dc3545'      // Red for below average
  });

  const createBarChartData = () => {
    if (!reportData) return null;

    const subjects = Object.keys(reportData);
    const levels = ['>=8', '6-8', '4-6', '<4'];
    const colors = getChartColors();

    const datasets = levels.map(level => ({
      label: level === '>=8' ? 'Xuất sắc (≥8 điểm)' :
             level === '6-8' ? 'Khá (6-8 điểm)' :
             level === '4-6' ? 'Trung bình (4-6 điểm)' :
             'Yếu (&lt;4 điểm)',
      data: subjects.map(subject => reportData[subject][level] || 0),
      backgroundColor: colors[level],
      borderColor: colors[level],
      borderWidth: 1
    }));

    return {
      labels: subjects.map(subject => SUBJECTS[subject] || subject),
      datasets
    };
  };

  const createDoughnutChartData = (subject) => {
    if (!reportData || !reportData[subject]) return null;

    const data = reportData[subject];
    const colors = getChartColors();
    const levels = ['>=8', '6-8', '4-6', '<4'];

    return {
      labels: [
        'Xuất sắc (≥8 điểm)',
        'Khá (6-8 điểm)', 
        'Trung bình (4-6 điểm)',
        'Yếu (&lt;4 điểm)'
      ],
      datasets: [{
        data: levels.map(level => data[level] || 0),
        backgroundColor: levels.map(level => colors[level]),
        borderColor: levels.map(level => colors[level]),
        borderWidth: 2
      }]
    };
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Thống kê phân bố điểm theo môn học'
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          precision: 0
        }
      }
    }
  };

  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
      },
      title: {
        display: true,
        text: `Phân bố điểm môn ${SUBJECTS[selectedSubject] || selectedSubject}`
      },
    }
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <Spinner animation="border" role="status" variant="primary">
          <span className="visually-hidden">Đang tải...</span>
        </Spinner>
        <p className="mt-3">Đang tải dữ liệu báo cáo...</p>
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

  const barChartData = createBarChartData();
  const doughnutChartData = createDoughnutChartData(selectedSubject);

  return (
    <div style={{ marginTop: '100px', minHeight: '80vh' }}>
      <Container>
        <Row>
          <Col>
            <div className="text-center mb-4">
              <h2 className="fw-bold text-primary">Báo cáo thống kê</h2>
              <p className="text-muted">
                Thống kê phân bố điểm thi THPT Quốc Gia 2024 theo 4 mức độ
              </p>
            </div>
          </Col>
        </Row>

        {/* Tổng quan thống kê */}
        <Row className="mb-4">
          <Col>
            <Card className="chart-container">
              <Card.Body>
                <Card.Title className="text-primary mb-3">
                  📊 Tổng quan phân bố điểm tất cả môn
                </Card.Title>
                {barChartData && (
                  <Bar data={barChartData} options={chartOptions} />
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Chi tiết theo môn */}
        <Row>
          <Col lg={6}>
            <Card className="chart-container">
              <Card.Body>
                <Card.Title className="text-primary mb-3">
                  🎯 Chi tiết theo môn
                </Card.Title>
                <Form.Select 
                  value={selectedSubject} 
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="mb-3"
                >
                  {Object.entries(SUBJECTS).map(([key, label]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </Form.Select>
                {doughnutChartData && (
                  <Doughnut data={doughnutChartData} options={doughnutOptions} />
                )}
              </Card.Body>
            </Card>
          </Col>

          <Col lg={6}>
            <Card className="chart-container">
              <Card.Body>
                <Card.Title className="text-primary mb-3">
                  📈 Thống kê số liệu
                </Card.Title>
                {reportData && reportData[selectedSubject] && (
                  <div className="score-grid">
                    <div className="score-item" style={{borderColor: '#28a745'}}>
                      <h6>Xuất sắc (≥8 điểm)</h6>
                      <span className="score" style={{color: '#28a745'}}>
                        {reportData[selectedSubject]['>=8']?.toLocaleString() || 0}
                      </span>
                    </div>
                    <div className="score-item" style={{borderColor: '#ffc107'}}>
                      <h6>Khá (6-8 điểm)</h6>
                      <span className="score" style={{color: '#ffc107'}}>
                        {reportData[selectedSubject]['6-8']?.toLocaleString() || 0}
                      </span>
                    </div>
                    <div className="score-item" style={{borderColor: '#fd7e14'}}>
                      <h6>Trung bình (4-6 điểm)</h6>
                      <span className="score" style={{color: '#fd7e14'}}>
                        {reportData[selectedSubject]['4-6']?.toLocaleString() || 0}
                      </span>
                    </div>
                    <div className="score-item" style={{borderColor: '#dc3545'}}>
                      <h6>Yếu (&lt;4 điểm)</h6>
                      <span className="score" style={{color: '#dc3545'}}>
                        {reportData[selectedSubject]['<4']?.toLocaleString() || 0}
                      </span>
                    </div>
                  </div>
                )}

                <div className="mt-4">
                  <h6 className="text-muted">Mô tả mức độ:</h6>
                  <ul className="list-unstyled small">
                    <li><span style={{color: '#28a745'}}>●</span> <strong>Xuất sắc:</strong> Từ 8.0 điểm trở lên</li>
                    <li><span style={{color: '#ffc107'}}>●</span> <strong>Khá:</strong> Từ 6.0 đến dưới 8.0 điểm</li>
                    <li><span style={{color: '#fd7e14'}}>●</span> <strong>Trung bình:</strong> Từ 4.0 đến dưới 6.0 điểm</li>
                    <li><span style={{color: '#dc3545'}}>●</span> <strong>Yếu:</strong> Dưới 4.0 điểm</li>
                  </ul>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Reports;