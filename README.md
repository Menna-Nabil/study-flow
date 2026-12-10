# Campus Flow (Study Flow)

**Campus Flow** is a modular React web application built with Vite for university students to organize their courses, academic tasks, deadlines, and overall semester progress.

---

## Tech Stack

- **Frontend Framework:** React 19 + Vite 8
- **Routing:** `react-router-dom` (v7)
- **HTTP Client:** `axios`
- **Linting:** `oxlint`
- **Styling:** Modular CSS with CSS Custom Properties (`src/styles/variables.css`, `src/styles/global.css`)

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
   Update `VITE_API_BASE_URL` in `.env` to match your backend API URL (defaults to `http://localhost:5000/api`).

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
| `/` | `ROUTES.DASHBOARD` | `Dashboard` | Main overview of courses, upcoming deadlines, and progress |
| `/courses` | `ROUTES.COURSES` | `CoursesList` | List of enrolled courses for the current semester |
| `/courses/:courseId` | `ROUTES.COURSE_DETAILS` | `CourseDetails` | Detailed view for a specific course (syllabus, schedule, linked tasks) |
| `/tasks` | `ROUTES.TASKS` | `TasksList` | List of academic tasks, assignments, and exams |
| `/tasks/:taskId` | `ROUTES.TASK_DETAILS` | `TaskDetails` | Detailed view for a single task (priority, deadline, checklist) |
| `/profile` | `ROUTES.PROFILE` | `ProfileSettings` | Student profile, semester info, and app preferences |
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
    │   ├── coursesApi.js             # Courses CRUD API methods (getAll, getById, create, update, remove)
    │   ├── tasksApi.js               # Tasks CRUD API methods (getAll, getById, create, update, remove)
    │   └── index.js                  # Barrel export for API services
    │
    ├── components/                   # Reusable UI components
    │   └── common/                   # Shared app-wide UI & feedback components
    │       ├── ConfirmModal.jsx      # Portal-based confirmation dialog (createPortal + useFocusRef + Escape key)
    │       ├── LoadingState.jsx      # Reusable loading indicator state
    │       ├── ErrorState.jsx        # Reusable error display with optional retry action
    │       ├── EmptyState.jsx        # Reusable empty-list placeholder with optional CTA
    │       └── index.js              # Barrel export for common components
    │
    ├── context/                      # Global state management (React Context API)
    │   ├── AppContext.jsx            # Global student profile & app-level state (AppProvider, useAppContext)
    │   ├── CoursesContext.jsx        # Courses state & placeholders (CoursesProvider, useCoursesContext)
    │   ├── TasksContext.jsx          # Tasks state & placeholders (TasksProvider, useTasksContext)
    │   └── index.js                  # Barrel export for all providers & hooks
    │
    ├── hooks/                        # Custom React hooks
    │   ├── useFocusRef.js            # Reusable useRef focus helper (auto-focuses element on condition/mount)
    │   ├── useAsyncState.js          # Minimal async state helper (data, loading, error, reset)
    │   └── index.js                  # Barrel export for hooks
    │
    ├── layouts/                      # Shared page shell & navigation
    │   ├── MainLayout.jsx            # Main layout shell combining Sidebar, Header, and <Outlet />
    │   ├── Sidebar.jsx               # Left navigation bar using React Router <NavLink>
    │   ├── Header.jsx                # Top bar displaying current semester and student name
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
    │   ├── variables.css             # CSS custom properties (colors, spacing, radii, shadows, fonts)
    │   └── global.css                # Base reset, layout shell, cards, buttons, states, and modal styles
    │
    └── utils/                        # Shared constants & helper utilities
        ├── constants.js              # ROUTES, TASK_STATUS, and TASK_PRIORITY constants
        ├── dateUtils.js              # formatDate() and getDaysUntil() deadline helpers
        └── index.js                  # Barrel export for utilities
```

---

## Architecture Highlights

- **API Layer (`src/api/`):**
  - `axiosClient` reads `VITE_API_BASE_URL`, sets a 10s timeout, unwraps `response.data`, and normalizes network errors.
  - `coursesApi` and `tasksApi` expose clean REST methods (`getAll`, `getById`, `create`, `update`, `remove`) ready to connect to any backend.
- **Portals & Focus Management:**
  - `ConfirmModal` renders into `#modal-root` (falling back to `document.body`) via `createPortal`, supports `Escape` key dismissal, and uses `useFocusRef` to automatically focus the cancel button when opened.
- **Consistent Feedback States:**
  - `LoadingState`, `ErrorState`, and `EmptyState` provide uniform UI feedback across all pages.

---

## Team Responsibilities (5 Members)

| Member | Ownership Area | Key Files / Folders |
| :--- | :--- | :--- |
| **Member 1** | **App Shell, Routing & Profile** | `src/App.jsx`, `src/layouts/`, `src/pages/ProfileSettings.jsx`, `src/context/AppContext.jsx`, `src/styles/` |
| **Member 2** | **Dashboard & Progress Analytics** | `src/pages/Dashboard.jsx`, summary widgets, upcoming deadlines overview & progress indicators |
| **Member 3** | **Courses Management** | `src/pages/CoursesList.jsx`, `src/pages/CourseDetails.jsx`, `src/context/CoursesContext.jsx`, `src/api/coursesApi.js` |
| **Member 4** | **Tasks & Deadlines** | `src/pages/TasksList.jsx`, `src/pages/TaskDetails.jsx`, `src/context/TasksContext.jsx`, `src/api/tasksApi.js` |
| **Member 5** | **Shared UI, API Core & Helpers** | `src/api/axiosClient.js`, `src/components/common/`, `src/hooks/`, `src/utils/` |

---

## Git Workflow

- **Remote Repository:** `https://github.com/Menna-Nabil/study-flow.git`
- **Default Branch:** `main`
- Create feature branches per task (e.g., `git checkout -b feat/courses-crud`) and open Pull Requests into `main`.
