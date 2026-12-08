# Satya Solar Solution — Full-Stack Corporate Web Platform (PART 1 & PART 2)

**Tagline:** Powering a Greener Tomorrow.  
**Positioning:** Your Trusted Partner for Smarter Solar & Energy Solutions.  
**Founder / CMD / CEO:** Anand Yadav  
**Registered Office:** SF 003, Parsvnath Plaza, Vibhuti Khund, Lucknow, Near Summit Building, PIN 206010, Uttar Pradesh, India.  
**Contact / WhatsApp:** +91 9889285285

---

## Final Architecture

Unified Node.js 22 + Express + MongoDB + React application designed for single-server production hosting on Hostinger:

```text
React Frontend (Vite SPA) -> Production Build (/dist) -> Express Server (server.ts) -> REST API (/api/v1/*) -> MongoDB (Mongoose)
```

### Folder Structure

```text
├── server.ts                          # Express bootstrap, DB connect, seed defaults, Vite dev / prod static
├── server/
│   ├── app.ts                         # Helmet, CORS, sanitizer, uploads serving, sitemap.xml, API routing
│   ├── config/
│   │   ├── env.ts                     # Validated server environment settings
│   │   └── db.ts                      # Mongoose connection lifecycle manager
│   ├── middleware/
│   │   ├── auth.ts                    # Bearer JWT verification & role authorization
│   │   ├── security.ts                # NoSQL key sanitizer, rate limiters, API logger
│   │   ├── upload.ts                  # Confined Multer storage (/uploads/images, /resumes, /support)
│   │   └── errorHandler.ts            # JSON 404 for /api/* & centralized error handler
│   ├── models/
│   │   ├── crmModels.ts               # AdminUsers, Leads, ContactEnquiries, CalculatorLeads, NewsletterSubscribers
│   │   ├── cmsModels.ts               # BlogPosts, BlogCategories, Pages, Testimonials, PortfolioProjects, GalleryItems, FAQs, HelpArticles
│   │   ├── operationsModels.ts        # ServiceRequests, Careers, JobApplications, ChannelPartnerApplications, ReferralApplications, Partners, SupportTickets, MediaAwards
│   │   ├── settingsModels.ts          # WebsiteSettings, CalculatorSettings
│   │   └── index.ts                   # Barrel export
│   ├── routes/
│   │   ├── health.routes.ts           # GET /api/health
│   │   ├── inquiry.routes.ts          # Legacy POST /api/inquiries adapter
│   │   └── v1/
│   │       ├── publicIntakeRoutes.ts  # Leads, contact, calculators, service requests + tracking, support tickets, referrals, channel partners, careers, newsletter, chatbot
│   │       ├── publicContentRoutes.ts # Public settings, blogs, portfolio, gallery, testimonials, FAQs, help, careers, partners, media-awards, editable pages
│   │       ├── adminAuthRoutes.ts     # Auth status, first-run setup, login, logout, me, password change, reset
│   │       ├── adminDashboardRoutes.ts# Dashboard metrics/charts, Leads CRM + CSV export, 20+ collection CRUD, settings, image upload, admin users
│   │       └── crudHelper.ts          # Pagination, search, filter CRUD router factory
│   └── services/
│       ├── chatbotService.ts          # @google/genai (gemini-4-hydrogen) + DB/FAQ fallback
│       └── seedDefaults.ts            # Idempotent non-credential initial settings, categories, FAQs & starter blogs
├── src/
│   ├── contexts/                      # ThemeContext, ConsultationContext, SiteSettingsContext, AdminAuthContext
│   ├── components/
│   │   ├── layout/                    # Header, Footer, BrandWordmark, MainLayout, PageBanner
│   │   ├── seo/                       # Dynamic SeoMeta manager
│   │   └── ui/                        # Preloader, ChatbotWidget, FloatingActions, ExitIntentPopup, ConsentBanner, ContactForm
│   ├── pages/
│   │   ├── CalculatorsPages.tsx       # Solar Installation Calculator & Solar Energy Calculator
│   │   ├── admin/                     # AdminLoginPage, AdminLayout (26+ modules), AdminOverviewView, AdminLeadsView, AdminResourceManager, AdminSettingsViews, AdminPortalPage
│   │   └── ...                        # All public pages (Home, About, Services, Solutions, Industries, PM Surya Ghar, Portfolio, Partners, Blog, Contact, Support, Legal)
│   └── utils/analytics.ts             # Consent-gated GA4 / GTM / Meta Pixel / Search Console loader & event tracking
```

---

## Database Models (23 Collections)

1. `AdminUsers`
2. `Leads`
3. `ContactEnquiries`
4. `CalculatorLeads`
5. `ServiceRequests`
6. `BlogPosts`
7. `BlogCategories`
8. `Pages`
9. `Testimonials`
10. `PortfolioProjects`
11. `GalleryItems`
12. `FAQs`
13. `HelpArticles`
14. `Careers`
15. `JobApplications`
16. `ChannelPartnerApplications`
17. `ReferralApplications`
18. `Partners`
19. `NewsletterSubscribers`
20. `WebsiteSettings`
21. `CalculatorSettings`
22. `SupportTickets`
23. `MediaAwards`

---

## REST API Reference

- **Health & SEO:** `GET /api/health`, `GET /sitemap.xml`
- **Public Intake (`/api/v1`):**
  - `POST /leads`, `POST /contact`
  - `GET /calculators/settings`, `POST /calculators/installation`, `POST /calculators/energy`
  - `POST /services/requests` (multipart photos), `GET /services/requests/track/:requestId`
  - `POST /support/tickets`, `POST /referrals`, `POST /partners/apply`, `POST /careers/apply` (multipart resume)
  - `POST /newsletter`, `POST /chatbot/message`
- **Public Content (`/api/v1`):** `GET /settings/public`, `/blogs`, `/blogs/:slug`, `/blogs/categories/list`, `/portfolio`, `/portfolio/:slug`, `/gallery`, `/testimonials`, `/faqs`, `/help`, `/careers`, `/careers/:slug`, `/partners`, `/media-awards`, `/pages/:slug`
- **Admin Auth (`/api/v1/admin/auth`):** `GET /status`, `POST /setup`, `POST /login`, `POST /logout`, `GET /me`, `POST /change-password`, `POST /forgot-password`, `POST /reset-password`
- **Admin Protected (`/api/v1/admin`):** `GET /dashboard`, `GET /leads`, `GET /leads/export/csv`, `POST /leads`, `PATCH /leads/:id`, `POST /leads/:id/notes`, `DELETE /leads/:id`, CRUD endpoints for all collections, `GET/PUT /website-settings`, `GET/PUT /calculator-settings`, `POST /upload/image`, `GET/POST/PATCH/DELETE /users`.

---

## Admin Access Setup (No Hardcoded Credentials)

Navigate to `/admin` in your browser. Two secure onboarding options are supported:

1. **First-Run Web Setup (Recommended when MongoDB is connected):**
   - Connect `MONGODB_URI` and ensure no admin users exist yet.
   - Visit `/admin` — the portal automatically detects `setupRequired: true` and lets you create the initial `super_admin` account.
2. **Environment-Configured Super Admin (`ADMIN_EMAIL` & `ADMIN_PASSWORD_HASH`):**
   - Generate a salted `scrypt` password hash locally using Node.js 22:
     ```bash
     node -e "const c=require('crypto'); const s=c.randomBytes(16).toString('hex'); c.scrypt('YourStrongPassword', s, 64, (e,d)=>{console.log(s+':'+d.toString('hex'))});"
     ```
   - Set `ADMIN_EMAIL` and `ADMIN_PASSWORD_HASH` in `.env` or Hostinger Environment Variables.

---

## Environment Variables (`.env.example`)

| Variable | Description |
| --- | --- |
| `NODE_ENV` | `development` or `production` |
| `PORT` | Server port (default `3000`, overridden by hosting platform) |
| `MONGODB_URI` | MongoDB Atlas or local connection string |
| `JWT_SECRET` | Cryptographically random secret for admin session signing |
| `APP_BASE_URL` | Canonical production URL (e.g., `https://yourdomain.com`) |
| `ADMIN_EMAIL` | Optional initial Super Admin email |
| `ADMIN_PASSWORD_HASH` | Optional `salt:hash` generated via Node `crypto.scrypt` |
| `WHATSAPP_NUMBER` | WhatsApp digits with country code (default `919889285285`) |
| `CONTACT_PHONE` | Public phone number (default `+919889285285`) |
| `GEMINI_API_KEY` | Google Gemini API key for live AI solar assistant responses |
| `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASSWORD`, `EMAIL_FROM` | Optional SMTP credentials for password reset / email alerts |

---

## Local Development & Production Build

```bash
# Install dependencies
npm install

# Run development server (Vite + Express API on port 3000)
npm run dev

# Build React frontend bundle for production
npm run build

# Start unified production Express server (Node.js 22)
npm start
```

---

## Hostinger Node.js Deployment Guide

1. **Repository Setup:** Push the complete repository to GitHub branch `main`.
2. **Hostinger Web App Settings:**
   - **Framework Preset:** `Express`
   - **Node.js Version:** `22.x`
   - **GitHub Branch:** `main`
   - **Root Directory:** `/`
   - **Build Command:** `npm run build`
   - **Start Command:** `npm start`
3. **Environment Variables:** Configure `NODE_ENV=production`, `MONGODB_URI`, `JWT_SECRET`, `APP_BASE_URL`, `WHATSAPP_NUMBER`, `CONTACT_PHONE`, and optionally `GEMINI_API_KEY`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD_HASH` inside Hostinger hPanel.
4. **MongoDB Atlas Network Access:** Whitelist Hostinger outbound IPs (or `0.0.0.0/0` with strong database user credentials).
5. **Post-Deploy Verification Checklist:**
   - Verify `GET /api/health` reports `ok: true` and `database.connected: true`.
   - Open `/admin`, complete initial admin setup (or sign in), and verify `Website Settings` + `Calculator Settings`.
   - Test a contact form submission and confirm it appears in `/admin` -> `Leads`.
   - Submit `sitemap.xml` to Google Search Console.
