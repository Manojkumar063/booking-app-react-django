# Django + React Authentication App

## Backend Setup (Django)

1. Navigate to backend folder:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run migrations:
```bash
python manage.py migrate
```

5. Start Django server:
```bash
python manage.py runserver
```

Backend runs on http://localhost:8000

## Frontend Setup (React)

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start React app:
```bash
npm start
```

Frontend runs on http://localhost:3000

## API Endpoints

- POST /api/auth/register/ - Register new user
- POST /api/auth/login/ - Login user
- GET /api/hotels/ - Get all hotels
- POST /api/bookings/ - Create a booking (requires authentication)
- GET /api/bookings/user/ - Get user's bookings (requires authentication)

## Features

- User registration with email
- User login with JWT tokens
- Protected landing page
- Logout functionality
- Hotel listing
- Hotel booking functionality
- User booking history

## Populate Sample Data

To add sample hotels to the database:
```bash
cd backend
python manage.py populate_hotels
```
