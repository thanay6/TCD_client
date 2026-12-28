Technical Consultants Directory — Frontend
A React-based web application for the BusinessLabs Technical Consultants Directory. The application connects clients with fractional CTOs, technical consultants, senior developers, and freelancers.
Implementation note: The BusinessLabs internship guide specifies Brilliant Directories as its required platform. This README describes a custom React frontend that implements the same business requirements against a separately developed backend API.

1. Project scope
The frontend provides role-aware experiences for:
- Visitors: browse the directory, search consultants, view public profiles, read content, and use the support chatbot.
- Consultants: register, build profiles, manage availability and portfolios, select eligible memberships, manage leads, bookings, and messages.
- Clients: register, search consultants, use Get Matched, post projects, purchase plans, book consultations, and communicate with eligible consultants.
- Administrators: manage users, categories, memberships, leads, completed-project approvals, reviews, content, banners, and chatbot conversations.
2. Suggested technology
Area	Technology
UI	React + Vite
Language	JavaScript or TypeScript
Routing	React Router
Server state	TanStack Query
Forms	React Hook Form
Validation	Zod
HTTP	Axios
Styling	CSS Modules / Tailwind CSS
Icons	Lucide React
Date and timezone	date-fns / date-fns-tz
Testing	Vitest + React Testing Library + Playwright
Choose one styling approach and apply it consistently. Keep API calls, business rules, and UI components separated.
3. Prerequisites
- Node.js LTS and npm
- Backend API running locally
- Git
- A modern browser
4. Setup
# Clone the repository
git clone <frontend-repository-url>
cd <frontend-directory>

# Install dependencies
npm install

# Create local environment configuration
cp .env.example .env

# Start the development server
npm run dev
Vite normally serves the application at http://localhost:5173. Confirm the actual URL printed by the terminal.
5. Environment variables
Create .env.example:
VITE_APP_NAME="Technical Consultants Directory"
VITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_APP_ENV=development
Only public configuration belongs in Vite environment variables. Never put database credentials, JWT signing secrets, Claude API keys, Stripe secret keys, or Razorpay secret keys in frontend variables.
6. Suggested folder structure
src/
├── app/
│   ├── App.jsx
│   ├── router.jsx
│   └── providers/
├── assets/
├── components/
│   ├── common/
│   ├── layout/
│   ├── forms/
│   ├── consultant/
│   └── feedback/
├── features/
│   ├── auth/
│   ├── consultants/
│   ├── categories/
│   ├── memberships/
│   ├── clients/
│   ├── projects/
│   ├── leads/
│   ├── matching/
│   ├── bookings/
│   ├── messaging/
│   ├── payments/
│   ├── chatbot/
│   ├── reviews/
│   └── admin/
├── hooks/
├── layouts/
├── lib/
│   ├── apiClient.js
│   ├── constants.js
│   └── permissions.js
├── routes/
├── services/
├── styles/
├── utils/
└── main.jsx
Keep feature-specific components, hooks, schemas, and API services inside their feature folder. Shared components should remain generic.
7. Application routes and pages
Public pages
Route	Page
/	Homepage
/consultants	Consultant directory and search results
/consultants/:slug	Consultant detail
/categories	Category directory
/categories/:slug	Consultants in a category
/membership-plans	Consultant and client plan comparison
/projects	Public project listing
/projects/:id	Project details
/case-studies	Case studies / articles
/contact	Contact Us
/login	Login
/register/consultant	Consultant registration
/register/client	Client registration
/forgot-password	Password recovery
Consultant dashboard
Suggested protected routes:
- /consultant/dashboard
- /consultant/profile
- /consultant/portfolio
- /consultant/membership
- /consultant/leads
- /consultant/availability
- /consultant/bookings
- /consultant/messages
- /consultant/reviews
- /consultant/payments
- /consultant/settings
Client dashboard
- /client/dashboard
- /client/profile
- /client/projects
- /client/leads or /client/matched-requests
- /client/bookings
- /client/messages
- /client/membership
- /client/payments
- /client/settings
Admin dashboard
- /admin/dashboard
- /admin/users
- /admin/consultants
- /admin/clients
- /admin/categories
- /admin/memberships
- /admin/projects
- /admin/leads
- /admin/bookings
- /admin/reviews
- /admin/payments
- /admin/content
- /admin/banners
- /admin/chatbot-conversations
- /admin/reports
- /admin/settings
Route names are a proposed frontend structure. Align them with the final backend API contract before implementation.
8. Core UI requirements
Homepage
Follow this section order:
1. Header and navigation
2. Hero section with a clear consultant-discovery message
3. Consultant search
4. Consultant categories
5. New Consultants row
6. Featured Consultants row
7. Platform information
8. “Join as a Consultant” and “Post a Project” calls to action
9. Footer
The New Consultants row shows up to 30 newest consultants registered within the last 30 days, newest first. The Featured Consultants row includes consultants with an active $50/month featuring add-on and all Exclusive Partners.
Consultant search and profile
Search filters should support:
- Technical skills / categories
- Programming languages
- Spoken languages
- Location
- Availability
- Membership tier
- Hourly budget: Under $25, $25–$50, $50–$100, $100–$200, and $200+
- Relevant experience and profile information where available
Consultant detail pages should show profile information, skills, languages, location, timezone, working hours, consultation rates, membership badge, portfolio, completed work, and eligible reviews. Do not display private client contact details.
Registration and profile forms
Consultant profile fields include name, technical skills, programming languages, location, spoken languages, working hours, timezone, budget/rate, GitHub URL, LinkedIn URL, portfolio, experience, and profile description.

Client forms should collect the information needed for account registration, project posting, and Get Matched requests. Collect only fields needed by the relevant workflow.
Membership plans
Show consultant and client plans in separate sections.

Consultant plans
Plan	Eligibility	Monthly	Yearly
Standard Member	0 completed projects	Free	Free
Verified Consultant	1–5	$29	$290
Premium Consultant	6–25	$59	$590
Exclusive Partner	26+	$149	$1,490
Consultants may purchase only a tier for which their admin-approved completed-project count makes them eligible.

Client plans
Plan	Monthly	Yearly	Main project-post allowance
Client Free	$0	$0	1 active post; $10 per post for 30 days
Client Verified	$9	$90	Up to 3 free posts at a time
Client Business	$29	$290	Up to 10 free posts at a time; posts featured
Client Enterprise	$79	$790	Unlimited posts; priority matching and admin support
Display plan features and restrictions from backend data where possible; do not independently calculate entitlements in the UI.
Leads and Get Matched
- Get Matched collects skills, project type, budget, location, language, and availability.
- Display the matching consultants returned by the backend.
- Standard Members pay $25 per purchased lead.
- Verified and Premium Consultants pay $5 per purchased lead.
- Exclusive Partners receive unlimited leads without a lead-viewing charge.
- Leads generated through Get Matched are free for the matched consultants.
- Keep client contact details hidden until the backend confirms the applicable access entitlement and payment.
Booking and messaging
- Consultants configure 30-minute and 60-minute consultation fees.
- Clients pay when booking.
- Show availability in the consultant's timezone and clearly display the client's local equivalent.
- Direct chat is allowed only when the consultant is Premium or Exclusive Partner and the client has a paid client plan.
- Free client plans cannot use direct chat.
AI chatbot
Provide a responsive chatbot interface. It should collect requirements one question at a time, display recommendations, and ask for explicit confirmation before submitting a lead. The frontend must call the backend chatbot endpoint; it must never call Claude directly with a secret key.
Reviews
Allow a client to submit a review only after a completed booking or project with that consultant. The backend must enforce this rule.
9. Authentication and route protection
- On application startup, check the persisted authentication session using the backend's session/token validation endpoint.
- Show a loading state while authentication is being checked.
- Redirect unauthenticated users to /login when they open protected routes.
- Redirect authenticated users to the appropriate dashboard based on their role.
- Hide unavailable actions in the UI, but always rely on backend authorization for actual access control.
- Prefer secure, HttpOnly cookies for refresh/session tokens where supported by the backend. Do not store long-lived secrets in local storage.
10. API integration conventions
Use one configured Axios instance. Suggested responsibilities:
- Add the access token or rely on the secure cookie strategy selected by the backend.
- Normalize API errors in one place.
- Handle 401 by refreshing the session or returning the user to login.
- Use TanStack Query for caching, loading states, retries, and invalidation.
- Keep endpoint paths in feature service files rather than scattering them across components.
Example service layout:
features/
  consultants/
    consultant.api.js
    consultant.queries.js
    consultant.schemas.js
    components/
    pages/
The final endpoint names and payloads must follow the backend's published OpenAPI/Swagger contract.
11. Payments
The UI should request checkout creation from the backend and use the provider's supported checkout flow.
- India: Razorpay, INR.
- Outside India: Stripe, USD.
- Test mode only for this project.
- Never mark an order, membership, lead, or booking as paid based only on a browser redirect.
- Refresh the relevant resource after the backend confirms payment status.
- Display payment status, receipt, and failure/retry states.
12. Accessibility, SEO, and responsive design
- Use semantic HTML and keyboard-accessible controls.
- Provide meaningful alt text for images.
- Check text/background contrast.
- Use consistent typography, spacing, button styles, and a small set of solid colours.
- Avoid bright gradient-heavy design.
- Add page titles, descriptions, canonical URLs, and social metadata for public pages.
- Use server rendering or prerendering if public directory SEO requires indexable dynamic pages.
- Test mobile layouts and avoid horizontal overflow.
- The BusinessLabs guide sets a mobile PageSpeed target of 80 or higher for the homepage.
13. Testing
Recommended checks:
- Unit tests for components, hooks, and formatting utilities.
- Integration tests for forms and API states.
- Playwright tests for registration, login, search, plan display, project posting, Get Matched, booking, checkout, and role-protected routes.
- Accessibility checks on key public and dashboard pages.
- Responsive checks at mobile, tablet, and desktop widths.
Business-critical acceptance checks include:
- A free client cannot direct-chat.
- Direct chat requires both an eligible consultant tier and a paid client plan.
- Consultant plan purchase options respect completed-project eligibility.
- Contact details remain hidden until lead access is granted.
- A client cannot review a consultant without a completed booking/project.
- Chatbot lead submission requires explicit client confirmation.
- Failed or unverified payments never unlock paid UI entitlements.
14. Scripts
Typical Vite scripts (confirm against package.json):
npm run dev
npm run build
npm run preview
npm run lint
npm run test
15. Development workflow
1. Agree on API contracts and shared enums with the backend.
2. Build the application shell, navigation, and role-based layouts.
3. Implement public directory pages and consultant profiles.
4. Implement authentication and onboarding.
5. Implement memberships and entitlement-aware dashboards.
6. Implement leads, projects, and matching.
7. Implement booking, messaging, and reviews.
8. Integrate payments and chatbot through backend endpoints.
9. Complete responsive, accessibility, SEO, and end-to-end testing.
16. Important security rules
- Never trust role, membership tier, price, or permission values submitted by the browser.
- Never expose payment secrets, Claude API keys, or private contact information in client bundles.
- Do not treat a hidden button as authorization.
- Do not expose private lead data in page source, network responses, or chatbot responses.
- Validate user input on both frontend and backend.