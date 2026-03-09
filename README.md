# CareerNova - AI Career Acceleration Platform 🚀

An intelligent platform that helps developers land their dream jobs faster with AI-powered tools for resume optimization, interview preparation, and real-time industry insights.

## 🌟 Features

- **AI Resume Builder** - Generate ATS-optimized resumes tailored to your target role
- **Smart Interview Prep** - Practice with AI-powered mock interviews and get instant feedback
- **Cover Letter Generator** - Create personalized cover letters that match job descriptions
- **Industry Insights** - Weekly updates on salary trends, in-demand skills, and market analysis
- **Performance Analytics** - Track interview progress and improvement over time
- **Real-time Market Data** - Stay competitive with current industry benchmarks

## 🛠️ Tech Stack

- **Frontend:** Next.js 15, React 19, Tailwind CSS, Shadcn UI
- **Backend:** Next.js API Routes, Prisma ORM
- **Database:** PostgreSQL (Neon)
- **Authentication:** Clerk
- **AI:** Google Gemini API
- **Background Jobs:** Inngest
- **UI Components:** Recharts, React Hook Form

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/careernova.git
cd careernova
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create `.env` file
```env
# Database
DATABASE_URL=your_neon_postgresql_url

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding

# Gemini API
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key
```

### 4. Setup database
```bash
npx prisma db push
```

### 5. Run development server
```bash
npm run dev
```

Visit `http://localhost:3000`

## 🔐 Environment Variables Guide

| Variable | Source | Required |
|----------|--------|----------|
| DATABASE_URL | Neon Console | ✅ |
| NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY | Clerk Dashboard | ✅ |
| CLERK_SECRET_KEY | Clerk Dashboard | ✅ |
| NEXT_PUBLIC_GEMINI_API_KEY | Google AI Studio | ✅ |


## 📝 License

MIT

---

Made with ❤️ for ambitious developers