# Fynity Operations & Client Success Portal

## Tech Stack

Frontend
- Next.js
- TypeScript
- Tailwind CSS

Backend
- Flask
- SQLAlchemy
- JWT Authentication

Database
- PostgreSQL

---

# Backend Setup

Go to backend folder

```bash
cd backend
```

Create virtual environment

```bash
python -m venv venv
```

Activate environment

Windows

```bash
venv\Scripts\activate
```

Install packages

```bash
pip install -r requirements.txt
```

Create `.env`

Example

```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/fynity_backend_db
SECRET_KEY=your_secret_key
JWT_SECRET_KEY=your_jwt_secret
```

Run migrations

```bash
flask db upgrade
```

Run backend

```bash
python run.py
```

Backend runs at

```
http://localhost:5000
```

---

# Frontend Setup

Open another terminal

```bash
cd frontend
```

Install packages

```bash
npm install
```

Create

```
.env.local
```

Add

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Run frontend

```bash
npm run dev
```

Frontend runs at

```
http://localhost:3000
```