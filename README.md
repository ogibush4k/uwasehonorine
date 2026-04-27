# 🌟 Uwase Honorine — Portfolio Website

A stunning, magical 3D personal portfolio built with React, Vite, Framer Motion, Three.js, Spline 3D, Node.js, Express, and MySQL.

---

## 📁 Project Structure

```
portfolio/
├── frontend/                  # React + Vite frontend
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── assets/            # Images (hero-photo.jpg, profile-professional.png)
│   │   ├── components/
│   │   │   ├── 3d/
│   │   │   │   ├── SplineBackground.jsx   # Spline 3D scene
│   │   │   │   └── FloatingParticles.jsx  # Magic particles
│   │   │   ├── sections/
│   │   │   │   ├── Hero.jsx
│   │   │   │   ├── About.jsx
│   │   │   │   ├── Skills.jsx
│   │   │   │   ├── Projects.jsx
│   │   │   │   ├── Services.jsx
│   │   │   │   ├── Experience.jsx
│   │   │   │   ├── Contact.jsx
│   │   │   │   └── Footer.jsx
│   │   │   └── ui/
│   │   │       └── Navbar.jsx
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── backend/                   # Node.js + Express backend
│   ├── config/
│   │   └── database.js        # MySQL connection pool
│   ├── middleware/
│   │   └── rateLimiter.js     # Rate limiting
│   ├── routes/
│   │   └── contact.js         # Contact form API
│   ├── server.js              # Main server entry
│   ├── schema.sql             # MySQL table setup
│   ├── .env.example           # Environment variables template
│   └── package.json
│
└── README.md                  # This file
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js v18+ and npm
- MySQL 8.0+

---

### Step 1: Clone / Download the project

```bash
# If you have git:
git clone <your-repo-url> portfolio
cd portfolio

# Or just navigate to the project folder
```

---

### Step 2: Set up MySQL Database

```bash
# Log into MySQL
mysql -u root -p

# Run the schema file
source /path/to/portfolio/backend/schema.sql
# OR from outside MySQL:
mysql -u root -p < backend/schema.sql
```

This creates the `portfolio_db` database and `contact_messages` table.

---

### Step 3: Configure Backend Environment

```bash
cd backend

# Copy the example env file
cp .env.example .env

# Edit .env with your actual values:
nano .env   # or use any text editor
```

Fill in your MySQL credentials and (optionally) Gmail app password.

> 📌 **Gmail App Password**: Go to Google Account → Security → 2-Step Verification → App Passwords → Generate one for "Mail".

---

### Step 4: Install & Start the Backend

```bash
# While in the backend folder:
npm install

# Start in development (auto-restarts on changes)
npm run dev

# OR start normally
npm start
```

✅ Backend runs on: `http://localhost:5000`
✅ Test it: `http://localhost:5000/api/health`

---

### Step 5: Install & Start the Frontend

Open a **new terminal window**:

```bash
cd frontend
npm install
npm run dev
```

✅ Frontend runs on: `http://localhost:3000`

---

## 🎨 Customizing Your Portfolio

### 1. Update Your Information
Edit these files:
- `src/components/sections/About.jsx` — personal bio, contact info
- `src/components/sections/Projects.jsx` — your real projects
- `src/components/sections/Skills.jsx` — your actual skill levels
- `src/components/sections/Experience.jsx` — your experience & education
- `src/components/sections/Services.jsx` — services you offer

### 2. Replace Your Photo
- Replace `src/assets/hero-photo.jpg` with your outdoor/casual photo
- Replace `src/assets/profile-professional.png` with your professional headshot

### 3. Add Your Own Spline Scene
1. Go to [spline.design](https://spline.design) and create a free account
2. Design or use a template 3D scene
3. Click **Share** → **Export** → copy the `.splinecode` URL
4. Open `src/components/3d/SplineBackground.jsx`
5. Replace the `scene="..."` URL with your URL

### 4. Update Social Links
Search for `https://github.com` and `https://linkedin.com` in the code and replace with your actual profile URLs.

---

## 🔐 Security Features

- **Helmet** — secure HTTP headers
- **CORS** — only your frontend can access the API
- **Rate Limiting** — 100 req/15min general, 5 contact/hour
- **Input Validation** — express-validator checks all fields
- **XSS Sanitization** — xss library strips harmful HTML
- **Environment Variables** — no secrets in code

---

## 🚀 Production Deployment

### Frontend (Vercel / Netlify)
```bash
cd frontend
npm run build
# Upload the `dist/` folder
```

### Backend (Railway / Render / VPS)
1. Set all `.env` variables in your hosting dashboard
2. Change `FRONTEND_URL` to your deployed frontend URL
3. Deploy the `backend/` folder

---

## 📧 Contact Form Flow

1. User fills out form on website
2. Frontend validates inputs
3. `POST /api/contact` is called
4. Backend validates + sanitizes
5. Message saved to MySQL `contact_messages`
6. Email notification sent to your Gmail
7. Success/error shown to user

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| 3D | Spline, Three.js, React Three Fiber |
| Icons | React Icons |
| Backend | Node.js, Express |
| Database | MySQL 8 |
| Email | Nodemailer |
| Security | Helmet, CORS, Rate Limit |

---

Made with ❤️ in Rwanda by Uwase Honorine
