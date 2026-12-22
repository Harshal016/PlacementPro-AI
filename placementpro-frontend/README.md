# PlacementPro AI Frontend

> **A modern React application for AI-powered placement preparation.**  
> PlacementPro AI helps students prepare for software engineering interviews through AI-generated interview reports, mock interview sessions, aptitude practice, analytics, experience sharing, and personalized learning—all within a responsive and intuitive user interface.

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-Build-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/TailwindCSS-Styling-06B6D4?logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/shadcn/ui-Components-black" />
  <img src="https://img.shields.io/badge/Zod-Validation-3068B7" />
  <img src="https://img.shields.io/badge/Responsive-Mobile%20Friendly-success" />
  <img src="https://img.shields.io/badge/Theme-Dark%20Mode-18181B" />
</p>

---

# 📖 Overview

**PlacementPro AI** is an AI-powered placement preparation platform built to simplify the interview preparation journey for students.

The frontend provides an intuitive and responsive user experience where users can:

- Generate AI-powered interview reports
- Participate in mock interviews
- Practice aptitude questions
- Track learning progress
- View detailed analytics
- Share interview experiences
- Manage subscriptions
- Personalize account settings

The application is built using **React 19**, **Vite**, **Tailwind CSS**, and **shadcn/ui**, following a modular and scalable component architecture.

---

# 🚀 Why PlacementPro AI?

Preparing for placements often requires switching between multiple platforms for:

- Resume analysis
- Mock interviews
- Aptitude preparation
- Progress tracking
- Learning roadmaps

PlacementPro AI combines these capabilities into one seamless platform, allowing students to focus on preparation instead of managing different tools.

---

# ✨ Features

## 🤖 AI Interview Preparation

Generate personalized interview reports based on:

- Resume
- Job Description
- Self Description

Receive:

- Skill gap analysis
- Recommended technologies
- Personalized preparation roadmap
- AI-generated interview questions

---

## 🎤 Mock Interview

Interactive AI interview experience featuring:

- Question-by-question interview flow
- Progress tracking
- AI-generated feedback
- Voice answer support

---

## 📚 Aptitude Practice

Prepare for placement exams through:

- Practice tests
- Topic-wise questions
- Previous attempts
- Performance tracking

---

## 📈 Analytics Dashboard

Monitor your preparation journey with:

- Practice statistics
- Interview progress
- Learning insights
- Performance analytics

---

## 👥 Experience Sharing

Students can:

- Share interview experiences
- Read experiences from others
- Learn company-specific interview patterns

---

## 💳 Subscription & Pricing

Premium subscription powered by Razorpay enables access to advanced AI features and higher usage limits.

---

## 👤 User Profile

Manage:

- Personal information
- Preferences
- Password
- Account details

---

## ⚙ Settings

Customize application preferences including:

- Dark Mode
- Theme
- User preferences

---

## 📱 Responsive Design

Optimized for:

- Desktop
- Tablet
- Mobile Devices

---

# 🖥 Pages

- 🏠 Landing Page
- 🔐 Authentication (Login & Signup)
- 📊 Dashboard
- 🤖 Mock Interview
- 📝 Practice Tests
- 📚 Previous Attempts
- 📈 Analytics
- 👥 Experience Feed
- ✍ My Experiences
- 💳 Pricing
- 👤 Profile
- ⚙ Settings

---

# 🏗 Application Architecture

The frontend follows a modular architecture for maintainability and scalability.

```text
Pages
   │
   ▼
Reusable Components
   │
   ▼
API Layer
   │
   ▼
Backend REST APIs
```

Project structure:

```text
src
├── assets
├── components
├── hooks
├── layouts
├── lib
├── pages
├── routes
├── services
├── utils
├── App.jsx
└── main.jsx
```

---

# 🎨 UI Highlights

- Modern Dashboard
- Responsive Layout
- Clean Navigation
- Reusable UI Components
- Form Validation
- Interactive User Experience
- Accessible Design
- Dark Mode Support

---

# 🛠 Tech Stack

## Frontend

- React 19
- Vite

## Styling

- Tailwind CSS
- shadcn/ui

## Validation

- Zod

## Routing

- React Router

## API Communication

- Axios

## Deployment

- Vercel

---

# 🔄 User Workflow

```text
Register/Login
        │
        ▼
Dashboard
        │
        ├────────► AI Interview Report
        │
        ├────────► Mock Interview
        │
        ├────────► Aptitude Practice
        │
        ├────────► Analytics
        │
        ├────────► Experience Sharing
        │
        ▼
Profile & Settings
```

---

# 🔌 Backend Integration

The frontend communicates with the PlacementPro AI Backend through REST APIs.

Major integrations include:

- Authentication
- AI Interview Report Generation
- Mock Interview
- Practice Tests
- Analytics
- Experience Sharing
- User Profile
- Subscription
- Payments

---

# ⚙ Environment Variables

Create a `.env` file.

```env
VITE_API_BASE_URL=
```

---

# 🚀 Getting Started

Clone the repository.

```bash
git clone https://github.com/omrokade123/placementpro-frontend.git

cd placementpro-frontend
```

Install dependencies.

```bash
npm install
```

Start the development server.

```bash
npm run dev
```

Build for production.

```bash
npm run build
```

Preview production build.

```bash
npm run preview
```

---

# 🌐 Deployment

The frontend is deployed using **Vercel**.

---

# 💡 Engineering Highlights

- Component-based architecture
- Modern React 19
- Fast development with Vite
- Reusable UI components
- Responsive design
- Dark mode support
- AI-powered workflows
- REST API integration
- Form validation using Zod
- Clean user experience

---

# 🔮 Future Improvements

- Notifications
- Real-time interview sessions
- PWA support
- Offline mode
- Internationalization
- Accessibility improvements
- Advanced analytics
- AI chat assistant

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Open a Pull Request.

---

# 📄 License

This project is intended for educational and portfolio purposes.

---

# 👨‍💻 Author

**Om Rokade**

- 🌐 Portfolio: https://om-rokade-portfolio.vercel.app/
- 💼 LinkedIn: https://www.linkedin.com/in/om-rokade
- 💻 GitHub: https://github.com/omrokade123

---

## ⭐ If you found this project helpful, consider giving it a star!