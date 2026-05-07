# 🧬 Anomix AI v3.0 — Complete Secure Medical Platform

> *"Turning anomalies into understanding."*

## 🚀 Quick Start

```bash
cd anomix-ai
npm install
npm run dev
# Opens at http://localhost:3000
```

## 🔐 Demo Login Credentials

| Role   | Email                | Password    |
|--------|----------------------|-------------|
| Parent | parent@example.com   | Parent123!  |
| Doctor | doctor@example.com   | Doctor123!  |
| Admin  | admin@anomix.ai      | Admin123!   |

---

## ✨ What's New in v3.0

### 🧬 Scalable Disease Library (35+ conditions)
- **Core Layer** (10 diseases): Full clinical detail — symptoms, diagnosis, treatment, prognosis, genes, subtypes
- **Extended Layer** (25+ diseases): Structured entries from genetic database
- **Live intelligent search**: by name, gene, symptom, keyword with fuzzy scoring
- **Pagination**: 12 per page, fast and smooth
- **Filters**: Category, Severity, Tier

### 🤖 Real AI Chat (Anthropic Claude API)
- Powered by Claude Sonnet — real medical intelligence
- Smart fallback responses if API unavailable
- Full conversation history saved to user profile
- Markdown rendering (bold, bullets) in AI responses
- Linked to disease database for enriched context

### ⚠️ Advanced Risk Calculator (5-Step)
- **Step 1**: Maternal/paternal age, consanguinity, ethnicity
- **Step 2**: Full family medical history (bilateral mapping)
- **Step 3**: Complete pregnancy history (miscarriages, stillbirth, prior abnormalities)
- **Step 4**: 9 child symptom categories with visual grid
- **Step 5**: Genetic testing results + teratogen exposure
- **Intelligent scoring engine**: weighted inputs, combo multipliers, 5 sub-scores
- **Recommendations**: personalized, evidence-based next steps
- **Save to profile**: risk assessments stored in user account

### 👤 Real User Profile System
- Profile data stored per user (localStorage per user ID, no shared data)
- Editable: name, phone, country, city, medical notes
- Child profiles: add/remove with name, age, condition
- Settings page: 5 tabs — Profile, Children, Password, Preferences, Account

### 🔒 No Fake Data
- User greeting uses actual logged-in user's name
- Child profiles come from saved user profile only
- No hardcoded "Sarah" or placeholder names
- Stories page: admin-verified only + submission form with consent

---

## 📁 Project Structure

```
src/
├── main.jsx                    ← Entry + 5 providers
├── App.jsx                     ← Role-based router
├── styles/global.css           ← Complete design system
├── context/
│   ├── AuthContext.jsx         ← JWT auth, login/register/logout
│   ├── UserContext.jsx         ← Real user profile (per-user storage)
│   ├── ChatContext.jsx         ← Anthropic API + smart fallback
│   ├── DoctorContext.jsx       ← Doctor verification system
│   └── StoriesContext.jsx      ← Admin-verified stories
├── data/
│   └── diseaseDatabase.js      ← 35+ diseases, search engine, symptom map
├── components/
│   ├── Icons.jsx
│   ├── layout/Sidebar.jsx      ← Role-aware, real user name
│   ├── layout/Topbar.jsx       ← Real user initials
│   └── shared/UIComponents.jsx
└── pages/
    ├── auth/AuthPages.jsx      ← Login, Register, ForgotPw
    ├── admin/AdminDashboard.jsx← Doctor approvals, story review
    ├── doctor/DoctorPages.jsx  ← Onboarding, dashboard, messaging
    ├── parent/
    │   ├── ParentPages.jsx     ← Home, Dashboard (real user data), DNA
    │   ├── LibraryPage.jsx     ← 35+ diseases, live search, pagination
    │   ├── RiskCalculator.jsx  ← 5-step advanced calculator
    │   ├── ChatPage.jsx        ← Claude AI powered chat
    │   ├── DoctorsPage.jsx     ← Verified-only directory
    │   └── StoriesPage.jsx     ← Admin-approved stories
    └── settings/SettingsPage.jsx ← Profile, Children, Password, Prefs
```

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + Vite 5 |
| AI Chat | Anthropic Claude Sonnet API |
| State | React Context API |
| User Storage | localStorage (per user ID) |
| Auth | JWT simulation (sessionStorage) |
| Styling | CSS Variables + Glassmorphism |

---

*Built with ❤️ for families navigating rare and complex medical conditions.*
