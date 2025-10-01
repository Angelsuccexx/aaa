# Cybersecurity AI Platform

A comprehensive cybersecurity monitoring platform with AI-powered threat detection.

## 🚀 Deployment to Render

### Prerequisites
- Render account
- PostgreSQL database (provided by Render)
- Redis instance (provided by Render)

### Deployment Steps

1. **Fork this repository** to your GitHub account

2. **Connect to Render**:
   - Go to [Render Dashboard](https://dashboard.render.com)
   - Click "New +" and select "Web Service"
   - Connect your GitHub repository
   - Select the repository

3. **Configure Service**:
   - **Name**: `cybersecurity-platform`
   - **Environment**: `Python`
   - **Region**: Choose closest to your users
   - **Branch**: `main`
   - **Root Directory**: (leave empty)
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app --bind 0.0.0.0:$PORT --workers 4 --threads 2 --timeout 120`

4. **Environment Variables**:
   - `SECRET_KEY`: Generate a secure random string
   - `JWT_SECRET`: Generate a secure random string
   - `DATABASE_URL`: Will be auto-provided by Render PostgreSQL
   - `REDIS_URL`: Will be auto-provided by Render Redis
   - `FLASK_ENV`: `production`

5. **Deploy**:
   - Click "Create Web Service"
   - Render will automatically build and deploy

### Services Architecture

- **Web Service**: Main Flask application (Python)
- **Celery Worker**: Background task processing
- **PostgreSQL**: Primary database
- **Redis**: Cache and message broker

### Local Development

```bash
# Clone repository
git clone <your-repo-url>
cd cybersecurity-platform

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set environment variables
cp .env.example .env
# Edit .env with your local values

# Run with Docker Compose
docker-compose up -d

# Or run locally
python app.py