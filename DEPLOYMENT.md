# 🚀 Deployment Guide

## Deploy Frontend lên Vercel

### Bước 1: Chuẩn bị
1. Push code lên GitHub repository
2. Đăng ký/đăng nhập Vercel: https://vercel.com

### Bước 2: Deploy
1. **Import Project** từ GitHub
2. **Select Framework**: React
3. **Root Directory**: `frontend/`
4. **Build Command**: `npm run build`
5. **Output Directory**: `build`

### Bước 3: Environment Variables
Trong Vercel dashboard, thêm:
- `REACT_APP_API_URL`: URL của backend (VD: `https://your-backend.herokuapp.com`)

### Bước 4: Deploy
Click **Deploy** và chờ build hoàn thành.

---

## Deploy Backend

### Option 1: Railway (Recommended)
1. Đăng ký Railway: https://railway.app
2. **Deploy from GitHub**
3. Select repository
4. Railway tự detect Python app
5. Set environment variables:
   - `PORT`: 8000
   - `CORS_ORIGINS`: https://your-frontend.vercel.app

### Option 2: Heroku
```bash
# Install Heroku CLI
# Login
heroku login

# Create app
heroku create your-backend-name

# Set environment variables
heroku config:set CORS_ORIGINS=https://your-frontend.vercel.app

# Deploy
git subtree push --prefix=backend heroku main
```

### Option 3: Render
1. Đăng ký Render: https://render.com
2. Connect GitHub
3. Create **Web Service**
4. Build Command: `pip install -r requirements.txt`
5. Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

---

## 🐳 Docker Deployment

### Local Docker
```bash
# Build và chạy tất cả services
docker-compose up --build

# Hoặc riêng lẻ
docker build -t gscores-backend -f Dockerfile.backend .
docker build -t gscores-frontend ./frontend

docker run -p 8000:8000 gscores-backend
docker run -p 3000:3000 gscores-frontend
```

### Docker Production
```bash
# Build for production
docker-compose -f docker-compose.prod.yml up --build
```

---

## 📝 Checklist Deployment

### Frontend ✅
- [x] Build command: `npm run build`
- [x] Environment variables configured
- [x] Vercel.json configured
- [x] CORS handling
- [x] Error boundaries

### Backend ✅
- [x] CORS origins set correctly
- [x] Database file included
- [x] Environment variables
- [x] Production optimizations
- [x] Health check endpoint (`/`)

### Post-Deployment ✅
- [ ] Test all API endpoints
- [ ] Verify CORS working
- [ ] Check responsive design
- [ ] Performance testing
- [ ] SEO optimization

---

## 🔧 Troubleshooting

### Common Issues

**CORS Error**
```
Solution: Update CORS_ORIGINS in backend với URL frontend
```

**API Not Found**
```
Solution: Check REACT_APP_API_URL trong Vercel environment variables
```

**Build Failed**
```
Solution: Check package.json và dependencies
```

**Database Error**
```
Solution: Ensure scores.db is included in deployment
```

---

## 🌟 Production URLs

- **Frontend**: https://g-scores.vercel.app
- **Backend**: https://g-scores-api.railway.app
- **Docs**: https://g-scores-api.railway.app/docs

---

## 📈 Performance Optimization

- [x] Code splitting
- [x] Lazy loading
- [x] Image optimization
- [x] SQL query optimization
- [x] Caching headers
- [x] Gzip compression