# Campus Flow (Study Flow)

**Campus Flow** is a modular React web application built with Vite for university students to organize their courses, academic tasks, deadlines, and overall semester progress.

---

## Tech Stack

- **Frontend Framework:** React 19 + Vite 8
- **Routing:** `react-router-dom` (v7)
- **HTTP Client:** `axios`
- **Linting:** `oxlint`
- **Styling:** Modular CSS with Light & Dark Theme CSS Custom Properties (`src/styles/variables.css`, `src/styles/global.css`)

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended)
- **npm**
- **Git**

### Installation & Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Menna-Nabil/study-flow.git
   cd study-flow
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   Update `VITE_API_BASE_URL` in `.env` to match your mock API URL (`[(https://6b1b516c11ecea21e8b6f146.mockapi.io/Tasks),(https://6b1b516c11ecea21e8b6f146.mockapi.io/Courses),(https://6b1c0ffb11ecea21e8b7dabf.mockapi.io/profile),(https://6b1c0ffb11ecea21e8b7dabf.mockapi.io/notifications)]`).

4. **Start the development server:**
   ```bash
   npm run dev
   ```

### Available Scripts

| Script | Command | Description |
| :--- | :--- | :--- |
| `dev` | `npm run dev` | Starts the Vite development server with HMR |
| `build` | `npm run build` | Builds the production bundle into `dist/` |
| `lint` | `npm run lint` | Runs `oxlint` across the codebase |
| `preview` | `npm run preview` | Previews the production build locally |

---

## Application Routes

All routes are configured in `src/App.jsx` using `BrowserRouter` and wrapped inside `MainLayout` (`Sidebar` + `Header` + `<Outlet />`). Route constants are centralized in `src/utils/constants.js`.

| Route Path | Constant | Page Component | Description |
| :--- | :--- | :--- | :--- |
| `/` | `ROUTES.DASHBOARD` | `Dashboard` | KPI cards, upcoming deadlines, task overview donut chart, and recently updated tasks |
| `/courses` | `ROUTES.COURSES` | `CoursesList` | Searchable grid of enrolled courses with color accents and quick actions |
| `/courses/:courseId` | `ROUTES.COURSE_DETAILS` | `CourseDetails` | Course hero card, instructor info, description, and linked course tasks |
| `/tasks` | `ROUTES.TASKS` | `TasksList` | Filterable & sortable tasks table (status, priority, course, due date) |
| `/tasks/:taskId` | `ROUTES.TASK_DETAILS` | `TaskDetails` | Task detail view with submission note, interactive subtasks, notes, and inline sidebar controls |
| `/profile` | `ROUTES.PROFILE` | `ProfileSettings` | Student profile form, dark mode & view preferences, and notification toggles |
| `*` | — | `NotFound` | Fallback 404 page with a link back to Dashboard |

---

## Complete Project Structure & File Reference

```text
campus-flow/
├── .env.example                      # Environment variable template (VITE_API_BASE_URL)
├── .gitignore                        # Git ignore rules (node_modules, dist, .env*, logs)
├── .oxlintrc.json                    # Oxlint configuration
├── index.html                        # HTML entry point (#root and #modal-root for portals)
├── package.json                      # Project metadata, scripts, and dependencies
├── package-lock.json                 # Locked dependency tree
├── vite.config.js                    # Vite configuration
├── README.md                         # Project documentation
├── public/                           # Static public assets
│   ├── favicon.svg
│   └── icons.svg
└── src/                              # Application source code
    ├── main.jsx                      # React entry point (renders <App /> and loads global.css)
    ├── App.jsx                       # Root component: Context providers + BrowserRouter routes
    │
    ├── api/                          # Axios client & API service layer
    │   ├── axiosClient.js            # Configured Axios instance (baseURL, timeout, interceptors)
    │   ├── coursesApi.js             # Courses CRUD API methods
    │   ├── tasksApi.js               # Tasks CRUD API methods
    │   ├── profileApi.js             # Student profile & preferences API methods
    │   ├── notificationsApi.js       # Notifications fetch & mark-as-read API methods
    │   └── index.js                  # Barrel export for API services
    │
    ├── data/                         # Starter seed/mock data for UI development
    │   └── mockData.js               # Seeded courses, tasks, subtasks, and notifications
    │
    ├── components/                   # Reusable & feature UI components
    │   ├── common/                   # Shared app-wide UI & feedback components
    │   │   ├── Modal.jsx             # Generic Portal modal shell (createPortal + Escape + focus)
    │   │   ├── ConfirmModal.jsx      # Portal-based confirmation dialog
    │   │   ├── Badge.jsx             # Status, priority, and course code pill badge
    │   │   ├── ProgressBar.jsx       # Horizontal progress bar (Sidebar & subtasks)
    │   │   ├── SkeletonLoader.jsx    # Loading skeleton placeholder
    │   │   ├── LoadingState.jsx      # Reusable loading indicator state
    │   │   ├── ErrorState.jsx        # Reusable error display with optional retry action
    │   │   ├── EmptyState.jsx        # Reusable empty-list placeholder with optional CTA
    │   │   └── index.js              # Barrel export for common components
    │   ├── header/                   # Top header interactive widgets
    │   │   ├── GlobalSearch.jsx      # Live global search bar & results dropdown
    │   │   ├── NotificationsPopover.jsx # Notifications bell + recent updates popover
    │   │   └── index.js
    │   ├── modals/                   # App-wide creation & editing modals
    │   │   ├── QuickAddModal.jsx     # Quick Add choice modal (New task / New course)
    │   │   ├── CourseFormModal.jsx   # Create / Edit course modal with 5-color swatch picker
    │   │   ├── TaskFormModal.jsx     # Create / Edit task modal
    │   │   └── index.js
    │   ├── dashboard/                # Dashboard page widgets
    │   │   ├── StatCard.jsx          # KPI metric card
    │   │   ├── UpcomingDeadlines.jsx # Upcoming deadlines list card
    │   │   ├── TaskOverviewChart.jsx # 3-segment task overview chart placeholder
    │   │   ├── RecentTasksRow.jsx    # Recently updated tasks row
    │   │   └── index.js
    │   ├── courses/                  # Courses page components
    │   │   ├── CourseCard.jsx        # Course card with color bar & quick actions
    │   │   └── index.js
    │   └── tasks/                    # Tasks page components
    │       ├── TaskFiltersBar.jsx    # Search, status, priority, course & sort toolbar
    │       ├── TasksTable.jsx        # Interactive tasks table
    │       ├── SubtaskList.jsx       # Interactive subtask checklist for TaskDetails
    │       └── index.js
    │
    ├── context/                      # Global state management (React Context API)
    │   ├── AppContext.jsx            # Student profile, dark/light theme, preferences & mobile drawer
    │   ├── NotificationsContext.jsx  # Notifications list, unread count & mark-as-read actions
    │   ├── CoursesContext.jsx        # Courses state & placeholders
    │   ├── TasksContext.jsx          # Tasks state & placeholders
    │   └── index.js                  # Barrel export for all providers & hooks
    │
    ├── hooks/                        # Custom React hooks
    │   ├── useFocusRef.js            # Reusable useRef focus helper
    │   ├── useAsyncState.js          # Minimal async state helper (data, loading, error, reset)
    │   ├── useDebounce.js            # Debounce hook for search inputs
    │   ├── useClickOutside.js        # Outside-click hook for dropdowns & popovers
    │   └── index.js                  # Barrel export for hooks
    │
    ├── layouts/                      # Shared page shell & navigation
    │   ├── MainLayout.jsx            # Shell combining Sidebar, Header, <Outlet />, and Quick Add modals
    │   ├── Sidebar.jsx               # Left navigation, semester progress widget & profile footer
    │   ├── Header.jsx                # Top bar with GlobalSearch, Quick Add, Dark Mode & Notifications
    │   └── index.js                  # Barrel export for layout components
    │
    ├── pages/                        # Route-level view components
    │   ├── Dashboard.jsx             # Dashboard view (/)
    │   ├── CoursesList.jsx           # Courses list view (/courses)
    │   ├── CourseDetails.jsx         # Single course details view (/courses/:courseId)
    │   ├── TasksList.jsx             # Tasks & deadlines list view (/tasks)
    │   ├── TaskDetails.jsx           # Single task details view (/tasks/:taskId)
    │   ├── ProfileSettings.jsx       # Student profile & settings view (/profile)
    │   ├── NotFound.jsx              # 404 Not Found view (*)
    │   └── index.js                  # Barrel export for all pages
    │
    ├── styles/                       # Global stylesheets & design tokens
    │   ├── variables.css             # Light & Dark mode CSS custom properties (pink #DB2777 accent)
    │   └── global.css                # Base reset, layout shell, cards, badges, tables, popovers & modals
    │
    └── utils/                        # Shared constants & helper utilities
        ├── constants.js              # ROUTES, TASK_STATUS, TASK_PRIORITY, SORT_OPTIONS, COURSE_COLORS
        ├── dateUtils.js              # formatDate(), getDaysUntil(), and formatRelativeTime()
        └── index.js                  # Barrel export for utilities
```

---

## Architecture Highlights

- **API Layer (`src/api/`):**
  - `axiosClient` reads `VITE_API_BASE_URL`, sets a 10s timeout, unwraps `response.data`, and normalizes network errors.
  - `coursesApi`, `tasksApi`, `profileApi`, and `notificationsApi` expose clean REST methods ready to connect to any backend.
- **Portals & Focus Management:**
  - `Modal` and `ConfirmModal` render into `#modal-root` (falling back to `document.body`) via `createPortal`, support `Escape` key dismissal, and use `useFocusRef` to manage focus when opened.
- **Consistent Feedback States:**
  - `LoadingState`, `ErrorState`, `EmptyState`, and `SkeletonLoader` provide uniform UI feedback across all pages.

---

## Git Workflow

- **Remote Repository:** `https://github.com/Menna-Nabil/study-flow.git`
- **Default Branch:** `main`
- Create feature branches per task (e.g., `git checkout -b feat/courses-crud`) and open Pull Requests into `main`.
