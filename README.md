# TIO College — React Website

A modern, fully responsive React website for **TIO College**, Ikorodu, Lagos, Nigeria.  
Converted from a static HTML/CSS/JS site into a clean React component architecture.

---

## 📁 Project Structure

```
tio-college/
├── public/
│   ├── index.html            # HTML shell with Google Fonts
│   └── logo.png              # Favicon
│
├── src/
│   ├── assets/images/        # All 31 school photos (normalized filenames)
│   ├── components/
│   │   ├── Navbar/           # Responsive navbar with mobile sidebar
│   │   ├── Footer/           # 3-column footer with social links
│   │   ├── Carousel/         # Auto-play image slider
│   │   ├── StatsCounter/     # Animated number counters (scroll-triggered)
│   │   ├── AlumniCard/       # Reusable alumni profile card
│   │   ├── GalleryGrid/      # Filterable gallery with lightbox
│   │   └── ContactForm/      # Validated form → Express API → Gmail
│   │
│   ├── data/
│   │   └── alumniData.js     # All 12 alumni profiles (data layer)
│   │
│   ├── pages/
│   │   ├── Home/             # Hero carousel, offerings, about, mission
│   │   ├── PrimarySchool/    # Subjects, activities, assessment
│   │   ├── SecondarySchool/  # JSS/SSS streams, exams, programs
│   │   ├── Gallery/          # Filterable photo gallery
│   │   ├── Alumni/           # Alumni grid listing
│   │   ├── AlumniProfile/    # Dynamic individual profile (/alumni/:id)
│   │   ├── Admissions/       # Stats, steps, requirements, apply CTA
│   │   └── Contact/          # Map embed, hotlines, contact form
│   │
│   ├── styles/
│   │   └── global.css        # CSS variables, reset, utility classes
│   │
│   ├── App.jsx               # Router + lazy-loaded routes
│   └── index.js              # React entry point
│
├── server/
│   ├── index.js              # Express + Nodemailer contact API
│   ├── package.json          # Server dependencies
│   └── .env.example          # Environment variable template
│
├── package.json              # React app (proxy → localhost:5000)
├── .gitignore
└── README.md
```

---

## 🚀 Running Locally

### Prerequisites
- **Node.js v18+** — https://nodejs.org
- A **Gmail App Password** for `oluladefolake01@gmail.com` (one-time setup, takes 2 minutes)

---

### Step 1 — Install React dependencies

```bash
# From the project root
npm install
```

---

### Step 2 — Configure the server

```bash
cd server
npm install
cp .env.example .env
```

Open `server/.env` — it already has the email addresses filled in. You only need to add one thing: your **Gmail App Password**.

```env
SMTP_USER=oluladefolake01@gmail.com
SMTP_PASS=xxxx xxxx xxxx xxxx   ← paste your App Password here
SCHOOL_EMAIL=oluladefolake01@gmail.com
```

#### How to generate a Gmail App Password (2 minutes)

1. Go to **https://myaccount.google.com** → **Security**
2. Make sure **2-Step Verification** is turned ON
3. In the search bar at the top type **"App Passwords"** and open it
4. Under "Select app" choose **Mail**, under "Select device" choose **Other** → type `TIO College`
5. Click **Generate** — copy the 16-character password shown
6. Paste it into `SMTP_PASS` in `server/.env`

> You only do this once. The App Password never expires unless you revoke it.

---

### Step 3 — Start both servers

Open **two terminal windows**:

**Terminal 1 — React frontend (port 3000):**
```bash
# From the project root
npm start
```

**Terminal 2 — Express API (port 5000):**
```bash
cd server
npm start
```

Open **http://localhost:3000** in your browser.

The React dev server automatically proxies `/api/contact` calls to Express on port 5000 — no extra configuration needed.

---

## ✉️ How the Contact Form Works

```
Browser (React form)
    │
    │  POST /api/contact  { name, email, message }
    ▼
Express server (port 5000)
    │
    │  Validates inputs
    │  Builds HTML email
    │
    ▼
Gmail SMTP (oluladefolake01@gmail.com)
    │
    ▼
Delivered to: oluladefolake01@gmail.com
(Reply-To is set to the sender's email so you can reply directly)
```

---

## 🏗️ Building for Production

```bash
# From the project root
npm run build
```

This creates an optimised `build/` folder ready to deploy.

---

## ☁️ Deployment Guide

### Option A — Netlify (Frontend) + Render (Backend) ← Recommended free option

#### Deploy the Express server on Render
1. Push this project to GitHub
2. Go to [render.com](https://render.com) → **New Web Service**
3. Connect your GitHub repo
4. Set **Root Directory** to `server`
5. **Build Command:** `npm install`
6. **Start Command:** `node index.js`
7. Add **Environment Variables** in the Render dashboard:

| Key | Value |
|-----|-------|
| `SMTP_USER` | `oluladefolake01@gmail.com` |
| `SMTP_PASS` | your Gmail App Password |
| `SCHOOL_EMAIL` | `oluladefolake01@gmail.com` |
| `CLIENT_ORIGIN` | your Netlify URL (add after deploying frontend) |

8. Deploy → copy your Render URL (e.g. `https://tio-college-api.onrender.com`)

#### Deploy the React frontend on Netlify
1. Go to [netlify.com](https://netlify.com) → **New site from Git**
2. Connect your GitHub repo
3. **Build command:** `npm run build`
4. **Publish directory:** `build`
5. Add **Environment Variable:**

| Key | Value |
|-----|-------|
| `REACT_APP_API_URL` | `https://tio-college-api.onrender.com` |

6. In `src/components/ContactForm/ContactForm.jsx`, change:
   ```js
   fetch('/api/contact', ...)
   ```
   to:
   ```js
   fetch(`${process.env.REACT_APP_API_URL}/api/contact`, ...)
   ```
7. Deploy

---

### Option B — Traditional cPanel Hosting

1. Build the React frontend: `npm run build`
2. Upload contents of `build/` to `public_html/`
3. Upload the `server/` folder to a directory outside `public_html/` (e.g. `/home/user/tio-api/`)
4. In cPanel → **Node.js Manager** → create a new app pointing to `server/index.js`
5. Set environment variables via cPanel or create `server/.env`
6. Add a reverse proxy rule so `/api/*` routes to your Node.js app port

---

## 🎨 Design System

Tokens defined in `src/styles/global.css`:

| Token | Value | Usage |
|---|---|---|
| `--blue-deep` | `#1a3a6b` | Navbar, footer, mission section |
| `--blue-mid` | `#1e5bb8` | Buttons, accents, active states |
| `--blue-light` | `#4e8df5` | Hero gradients |
| `--blue-pale` | `#e8f0fc` | Tag backgrounds, section fills |
| `--cream` | `#f9f5ee` | Alternating section backgrounds |
| `--white` | `#ffffff` | Cards, forms, base |

Fonts: **Playfair Display** (headings) + **DM Sans** (body)

---

## ✅ Features

- [x] Fully responsive — mobile-first, tested at 320px → 1440px
- [x] React Router v6 with lazy-loaded pages (code splitting)
- [x] Auto-play hero carousel with pause-on-hover
- [x] Scroll-triggered animated statistics counter
- [x] Filterable photo gallery with lightbox viewer
- [x] 12 alumni profiles with dynamic routing (`/alumni/:id`)
- [x] Previous / Next navigation between alumni profiles
- [x] Contact form with client-side validation
- [x] Express + Nodemailer backend → delivers to `oluladefolake01@gmail.com`
- [x] Google Maps embed on Contact page
- [x] Mobile hamburger sidebar with Academics dropdown
- [x] Smooth hover animations throughout
- [x] Lazy-loaded images (`loading="lazy"`)
- [x] Google Analytics tag preserved (G-0E6D2ZFC90)
- [x] All original content preserved exactly

---

## 📞 School Contact

**TIO College**  
KM 2½, Ikorodu-Itokin Road, Opp. Sawmill,  
Itamaga, Ikorodu, Lagos State, Nigeria

📞 08030827647 · 08121588784 · 08023153666
