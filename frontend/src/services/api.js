import axios from 'axios';

// API Base URL - supports both development and production
const API_BASE = process.env.REACT_APP_API_URL || 
                (process.env.NODE_ENV === 'production' 
                  ? 'https://your-backend-url.com' 
                  : 'http://localhost:8000');

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const SUBJECTS = {
  toan: "Toán",
  ngu_van: "Ngữ văn", 
  ngoai_ngu: "Ngoại ngữ",
  vat_li: "Vật lý",
  hoa_hoc: "Hóa học",
  sinh_hoc: "Sinh học",
  lich_su: "Lịch sử",
  dia_li: "Địa lý",
  gdcd: "GDCD"
};

export const studentService = {
  // Get student by SBD
  async getStudent(sbd) {
    try {
      const response = await api.get(`/student/${sbd}`);
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        throw new Error('Không tìm thấy thí sinh với SBD này');
      }
      throw new Error('Lỗi khi tra cứu thông tin thí sinh');
    }
  },

  // Get top 10 students of group A
  async getTop10A() {
    try {
      const response = await api.get('/top10A');
      return response.data;
    } catch (error) {
      throw new Error('Lỗi khi lấy danh sách top 10 khối A');
    }
  },
};

export const reportService = {
  // Get all subjects
  async getSubjects() {
    try {
      const response = await api.get('/subjects');
      return response.data;
    } catch (error) {
      throw new Error('Lỗi khi lấy danh sách môn học');
    }
  },

  // Get report levels statistics  
  async getReportLevels() {
    try {
      const response = await api.get('/report');
      return response.data;
    } catch (error) {
      throw new Error('Lỗi khi lấy báo cáo thống kê');
    }
  },

  // Get subject distribution
  async getSubjectDistribution(subject, bin = 0.5) {
    try {
      const response = await api.get(`/subject-distribution/${subject}`, {
        params: { bin }
      });
      return response.data;
    } catch (error) {
      throw new Error(`Lỗi khi lấy phân bố điểm môn ${subject}`);
    }
  },
};

export default api;