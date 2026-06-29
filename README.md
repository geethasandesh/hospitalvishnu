# Vishnu Multi Speciality Hospital — Website

A premium, responsive hospital website built with **React**, **Vite**, and **Tailwind CSS**.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Project Structure

```
src/
├── components/
│   ├── home/          # Home page sections
│   ├── layout/        # Header, Footer, TopBar, Layout
│   └── ui/            # Reusable UI (Button, cards, headings)
├── data/              # Site content, doctors, departments
├── pages/             # Route pages
├── App.jsx
└── main.jsx

public/
└── images/            # Logo & photos (replace with your own)
```

## Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/about` | About the hospital |
| `/departments` | All departments |
| `/doctors` | Doctor profiles |
| `/appointments` | Appointment booking form |
| `/contact` | Contact info & map |

## Replace Placeholder Content

Edit **`src/data/siteConfig.js`** for:

- Phone numbers, email, address
- Social media URLs
- Google Maps embed link
- Image paths

### Images to upload

Place your files in `public/images/`:

| File | Used for |
|------|----------|
| `logo.svg` or `logo.png` | Header & footer logo |
| `hero-hospital.jpg` | Home hero |
| `about-building.jpg` | About sections |
| `team.jpg` | About page |
| `dept-*.jpg` | Department cards |
| `doctors/doctor-1.jpg` … `doctor-6.jpg` | Doctor photos |

Update paths in `siteConfig.js`, `departments.js`, and `doctors.js` if you use different filenames.

## Build for Production

```bash
npm run build
npm run preview
```

## Tech Stack

- React 19 + React Router
- Tailwind CSS v4
- Lucide React icons
- DM Sans + Source Serif 4 fonts
