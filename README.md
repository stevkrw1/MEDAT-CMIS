# MEDAT-CMIS — Construction Management Information System

**MEDAT-CMIS** is a full-stack Construction Management Information System designed to centralize construction project tracking, resource allocation, role-based approvals, and operational audit logging.

🌐 **Live Deployment:** [medat-cmis-ppiy.vercel.app](https://vercel.app)

---

## Key Features
- **Centralized Project & Site Tracking:** Real-time visibility into active construction milestones, budgets, and progress reports.
- **Role-Based Access Control (RBAC):** Secure authentication and permission boundaries powered by Supabase Auth and Row-Level Security (RLS).
- **Resource & Inventory Workflows:** Structured tracking for construction materials, equipment allocation, and vendor deliverables.
- **Accountability & Audit Trails:** Timestamped activity logs replacing fragmented manual spreadsheets with verifiable operational records.

## Tech Stack
- **Frontend:** React, JavaScript (ES6+), Tailwind CSS
- **Backend & Database:** Supabase (PostgreSQL, Authentication, Row-Level Security)
- **Deployment:** Vercel

## Project Structure
```text
├── componets/          # Reusable UI components
├── contexts/           # React Context providers (auth & global state)
├── layout/             # Application shell, navigation, and protected layouts
├── lib/                # Utility functions and helper modules
├── pages/              # Core application views and dashboards
├── App.jsx             # Root routing and layout configuration
├── main.jsx            # Application entry point
├── supabaseClient.js   # Supabase client initialization
└── tailwind.config.js  # Tailwind CSS theme and styling rules
```

## Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd MEDAT-CMIS
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

## License
This project is licensed under the MIT License.
