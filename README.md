# G-Scores - Hệ thống tra cứu điểm thi THPT Quốc Gia 2024

Dự án web application tra cứu điểm thi THPT với backend FastAPI và frontend React.

## 🎯 Tính năng

### Must Have (Đã hoàn thành)
- ✅ **Tra cứu điểm theo SBD**: Form nhập số báo danh và hiển thị kết quả chi tiết
- ✅ **Báo cáo thống kê**: Charts hiển thị phân bố điểm theo 4 mức độ (≥8, 6-8, 4-6, <4) cho tất cả môn học
- ✅ **Top 10 khối A**: Danh sách 10 thí sinh có điểm cao nhất khối A (Toán + Lý + Hóa)
- ✅ **Responsive Design**: Giao diện tương thích trên desktop, tablet và mobile

### Nice to Have
- ✅ **Modern UI/UX**: Sử dụng Bootstrap 5 và Google Fonts (Rubik)
- ✅ **Charts**: Biểu đồ Bar và Doughnut chart với Chart.js
- ✅ **API Integration**: RESTful API với error handling

## 🏗️ Kiến trúc dự án

```
webdev-intern-assignment-3/
├── backend/                    # FastAPI Backend
│   ├── api/                   # API routers
│   ├── core/                  # Config & database
│   ├── domain/                # Models & schemas
│   ├── infra/                 # Repository layer
│   ├── services/              # Business logic
│   └── dataset/               # Raw data CSV
├── frontend/                  # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── pages/             # Page components
│   │   ├── services/          # API services
│   │   └── App.js
└── README.md
```

## 🚀 Hướng dẫn chạy local

### Yêu cầu hệ thống
- Python 3.12+ (với conda environment)
- Node.js 16+
- npm hoặc yarn

### Backend (FastAPI)

1. **Kích hoạt môi trường conda:**
```bash
conda activate go
```

2. **Di chuyển vào thư mục backend:**
```bash
cd backend
```

3. **Cài đặt dependencies:**
```bash
pip install -r ../requirements.txt
```

4. **Chạy server:**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend sẽ chạy tại: **http://localhost:8000**

### Frontend (React)

1. **Mở terminal mới và di chuyển vào thư mục frontend:**
```bash
cd frontend
```

2. **Cài đặt dependencies:**
```bash
npm install
```

3. **Chạy React app:**
```bash
npm start
```

Frontend sẽ chạy tại: **http://localhost:3000**

## 📋 API Endpoints

### Students
- `GET /student/{sbd}` - Tra cứu thí sinh theo SBD
- `GET /top10A` - Top 10 thí sinh khối A

### Reports  
- `GET /subjects` - Danh sách môn học
- `GET /report` - Báo cáo thống kê 4 mức điểm
- `GET /subject-distribution/{subject}` - Phân bố điểm theo môn

### Root
- `GET /` - Health check

## 🎨 Screenshots

### Trang chủ
- Hero section với call-to-action
- Feature cards giới thiệu tính năng
- Thống kê tổng quan

### Tra cứu điểm
- Form nhập SBD với validation
- Hiển thị điểm từng môn học
- Tính điểm theo khối thi (A, A1, B, C, D)

### Báo cáo thống kê
- Bar chart tổng quan tất cả môn
- Doughnut chart chi tiết theo môn
- Thống kê số liệu

### Top 10 khối A
- Ranking với badges
- Progress bars hiển thị tỷ lệ điểm
- Thống kê tổng quan top 10

## 🔧 Cấu hình

### Backend
- Database: SQLite (scores.db)
- CORS: Configured for frontend integration
- Port: 8000

### Frontend
- Proxy: http://localhost:8000 (backend)
- Port: 3000
- UI Framework: Bootstrap 5
- Charts: Chart.js + react-chartjs-2

## 📱 Responsive Design

Giao diện được tối ưu cho:
- **Desktop**: Full features với layout 2-3 cột
- **Tablet**: Responsive grid system
- **Mobile**: Single column layout, touch-friendly

## 🚀 Deploy

### Frontend (Vercel)
1. **Push lên GitHub**
2. **Connect Vercel** với repository
3. **Configure**:
   - Framework: React
   - Root Directory: `frontend/`
   - Build Command: `npm run build`
   - Output Directory: `build`
4. **Environment Variables**:
   - `REACT_APP_API_URL`: Backend URL
5. **Deploy** 🎉

### Backend (Railway/Heroku)
1. **Railway** (Recommended):
   - Connect GitHub repo
   - Auto-detect Python
   - Set `CORS_ORIGINS` = Frontend URL
2. **Heroku**:
   ```bash
   heroku create your-backend-name
   heroku config:set CORS_ORIGINS=https://your-frontend.vercel.app
   git subtree push --prefix=backend heroku main
   ```

### Docker
```bash
# Development
docker-compose up --build

# Production  
docker-compose -f docker-compose.prod.yml up --build
```

**📖 Chi tiết**: Xem [DEPLOYMENT.md](./DEPLOYMENT.md)

## 🛠️ Tech Stack

### Backend
- **Framework**: FastAPI
- **Database**: SQLite + SQLAlchemy
- **Data Processing**: Pandas
- **Validation**: Pydantic v2

### Frontend
- **Framework**: React 18
- **Routing**: React Router v6
- **UI**: Bootstrap 5 + React Bootstrap
- **Charts**: Chart.js + react-chartjs-2
- **HTTP Client**: Axios

## 📊 Data Structure

### Student Model
```python
{
    "id": int,
    "sbd": str,
    "toan": float,
    "ngu_van": float,
    "ngoai_ngu": float,
    "vat_li": float,
    "hoa_hoc": float,
    "sinh_hoc": float,
    "lich_su": float,
    "dia_li": float,
    "gdcd": float,
    "ma_ngoai_ngu": str
}
```

### Report Levels
```python
{
    "subject_name": {
        ">=8": int,    # Xuất sắc
        "6-8": int,    # Khá  
        "4-6": int,    # Trung bình
        "<4": int      # Yếu
    }
}
```

## 👨‍💻 Development

### Thêm tính năng mới
1. Backend: Thêm endpoint trong `api/`
2. Frontend: Thêm service trong `services/` và component trong `pages/`
3. Update routing trong `App.js`

### Testing
- Backend: FastAPI có built-in testing với pytest
- Frontend: React Testing Library

## 📝 Notes

- Database được tự động tạo từ CSV data khi chạy backend lần đầu
- Frontend có error handling và loading states
- API có CORS configured cho development
- Responsive design theo mobile-first approach

## 🤝 Contributing

1. Fork the project
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open Pull Request

## 📄 License

This project is for educational purposes (Golden Owl Internship Assignment).

---

**Developed by**: [Your Name]  
**Assignment**: Golden Owl Web Developer Intern  
**Year**: 2024