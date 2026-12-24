# TCD Client

This repository contains a React 19 application built with Vite 8 and JavaScript/JSX.

## Application flow

```text
index.html
  -> src/main.jsx
  -> src/app/App.jsx
  -> src/app/providers.jsx
  -> React Router
  -> src/app/router.jsx
```

- `src/main.jsx` creates the React root and enables `React.StrictMode`.
- `src/app/App.jsx` wraps the router in the application providers.
- `src/app/providers.jsx` provides TanStack React Query and React Hot Toast.
- `src/app/router.jsx` creates the browser router.

## What is already configured

### Core dependencies

The `package.json` includes:

- React and React DOM
- Vite and the React Vite plugin
- React Router DOM
- TanStack React Query
- Axios
- React Hook Form
- Zod
- Zustand
- React Hot Toast
- Lucide icons
- ESLint and React Hooks ESLint plugins

The dependency lock file is `package-lock.json`, so `npm ci` is the recommended clean installation command.

### React Query

`src/app/providers.jsx` creates a `QueryClient` with:

- A 60-second stale time
- One retry for failed queries
- No automatic refetch when the browser window receives focus

This provider is active.

`src/app/queryClient.js` exists but is empty and currently unused.

### Toast notifications

`src/components/feedback/ToastProvider.jsx` is active.

It configures:

- Top-right position
- 3-second duration
- Custom success/error colors
- Rounded white toast styling

Use `toast.success(...)`, `toast.error(...)`, and other functions from `react-hot-toast`.

### API setup

`src/services/api/axiosInstance.js` provides:

- A configured `baseURL`
- Request timeout
- JSON headers
- Bearer-token attachment from `localStorage.accessToken`
- API request/response logging
- Removal of an expired token on HTTP 401
- Redirect to `/login` on unauthorized responses

`src/config/env.js` reads:

- `VITE_APP_NAME`
- `VITE_APP_ENV`
- `VITE_API_BASE_URL`
- `VITE_API_TIMEOUT`
- `VITE_ENABLE_LOGS`

`VITE_API_BASE_URL` is mandatory. The application throws an error during startup if it is missing.

The example configuration is in `.env.example`. A `.env` file also exists in the project.

### Layout components

The following components are already created:

- `src/layouts/MainLayout.jsx`
- `src/layouts/Navbar.jsx`
- `src/layouts/Sidebar.jsx`

The layout includes:

- A responsive sidebar
- A mobile menu button
- A sidebar overlay
- Navbar search
- Notification and profile buttons
- A main content outlet
- A footer
- Sidebar links for Dashboard, Users, Products, Reports, and Settings

The layout CSS is in `src/assets/styles/global.css`, with design variables in `src/assets/styles/variables.css`.

`src/layouts/MainContent.jsx` exists but is empty.

### Routing structure

`src/app/router.jsx` contains commented examples for:

- `/`
- `/dashboard`
- `/users`
- `/products`
- `/reports`
- `/settings`

The route array is currently empty, so no application route is active.

### Utility and support files

These files exist but are mostly placeholders:

- `src/services/api/apiEndpoints.js`
- `src/hooks/useAuth.js`
- `src/hooks/useDebounce.js`
- `src/routes/ProtectedRoute.jsx`
- `src/utils/constants.js`
- `src/utils/helpers.js`
- `src/utils/formatters.js`

They need implementation before they can be used.

## What is not yet ready

### 1. No active routes

The router currently contains no active route definitions. The prepared layout will not appear until routes are added.

You need to:

1. Create page components.
2. Add them to `src/app/router.jsx`.
3. Mount `MainLayout`.
4. Add a default redirect or dashboard route.

The intended route structure is already commented in `src/app/router.jsx`.

### 2. No feature/page modules

No `src/features` directory is present.

Create application pages such as:

```text
src/features/dashboard/pages/Dashboard.jsx
src/features/users/pages/Users.jsx
src/features/products/pages/Products.jsx
src/features/reports/pages/Reports.jsx
src/features/settings/pages/Settings.jsx
```

The router comments refer to Dashboard and Users pages, but those files do not exist.

### 3. Authentication is incomplete

Authentication-related code is not implemented:

- `useAuth.js` is empty.
- `ProtectedRoute.jsx` is empty.
- No login route is defined.
- No auth store is present.
- Axios only manages the token and redirects on 401.

You need to decide and implement:

- Login page
- Token storage policy
- Authentication state
- Protected-route behavior
- Logout behavior
- Refresh-token behavior, if required

### 4. API endpoint definitions are commented

`src/services/api/apiEndpoints.js` contains commented examples for authentication, users, and dashboard endpoints.

It currently exports an empty object.

### 5. Form and state libraries are installed but unused

The project includes:

- React Hook Form
- Zod
- Zustand

No application code currently uses them.

### 6. Duplicate template files remain

These are legacy Vite template files and are not used by the active entry point:

- `src/App.jsx`
- `src/App.css`
- `src/index.css`

The active application uses `src/app/App.jsx` and `src/assets/styles/global.css`.

### 7. No test setup

There is no test runner or test script in the package manifest.

## Development commands

From the project directory:

```powershell
npm ci
npm run dev
```

The Vite configuration is in `vite.config.js`.

The example environment file sets:

- Port: `3000`
- API URL: `http://localhost:5000/api/v1`
- API timeout: `30000`
- Logging: enabled

Vite is configured to expose the server on `0.0.0.0` and use a strict port.

## Validation status

The existing production build succeeds:

```text
npm run build
✓ built successfully
```

The existing lint command currently reports three errors:

- Two unused imports in `src/app/router.jsx`
- `process` not recognized by ESLint in `vite.config.js`

Correct these before beginning major application work.

## Recommended starting point

1. Run `npm ci`.
2. Confirm `.env` contains a valid `VITE_API_BASE_URL`.
3. Create your first feature page, such as `Dashboard.jsx`.
4. Activate the route definitions in `src/app/router.jsx`.
5. Mount `MainLayout` and add the page as a child route.
6. Implement authentication only when the login/API contract is known.
7. Add API endpoint constants and service functions as backend endpoints become available.
8. Fix the current lint errors.
9. Run `npm run build` after each major route or feature addition.
