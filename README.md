# Campus Flow

**Campus Flow** is a React web application for university students to organize courses, academic tasks, deadlines, and progress.

## Tech Stack

- **React 19** + **Vite**
- **React Router (`react-router-dom`)** for client-side routing
- **Axios (`axios`)** for HTTP API communication

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation & Setup

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd campus-flow
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Update `VITE_API_BASE_URL` in `.env` if your backend runs on a different URL.

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Build for production:
   ```bash
   npm run build
   ```

## Project Structure

```text
src/
├── api/          # Axios client & API service modules (coursesApi, tasksApi)
├── components/   # Reusable UI components (common/ConfirmModal, states)
├── context/      # React Context providers (AppContext, CoursesContext, TasksContext)
├── hooks/        # Custom hooks (useFocusRef, useAsyncState)
├── layouts/      # Shared layout shell (MainLayout, Sidebar, Header)
├── pages/        # Route views (Dashboard, CoursesList, CourseDetails, TasksList, TaskDetails, ProfileSettings, NotFound)
├── styles/       # Global styles & CSS variables
└── utils/        # Constants and date/formatting helpers
```

## Team Responsibilities (5 Members)

| Member | Ownership Area | Key Files / Folders |
| :--- | :--- | :--- |
| **Member 1** | **App Shell, Routing & Profile** | `src/App.jsx`, `src/layouts/`, `src/pages/ProfileSettings.jsx`, `src/context/AppContext.jsx`, `src/styles/` |
| **Member 2** | **Dashboard & Progress Analytics** | `src/pages/Dashboard.jsx`, summary widgets, deadline overview & progress indicators |
| **Member 3** | **Courses Management** | `src/pages/CoursesList.jsx`, `src/pages/CourseDetails.jsx`, `src/context/CoursesContext.jsx`, `src/api/coursesApi.js` |
| **Member 4** | **Tasks & Deadlines** | `src/pages/TasksList.jsx`, `src/pages/TaskDetails.jsx`, `src/context/TasksContext.jsx`, `src/api/tasksApi.js` |
| **Member 5** | **Shared UI, API Core & Helpers** | `src/api/axiosClient.js`, `src/components/common/`, `src/hooks/`, `src/utils/` |

## Linking Remote GitHub Repository

This repository is initialized locally without a remote origin. To link your GitHub repository:

```bash
git remote add origin <your-github-repo-url>
git branch -M main
git push -u origin main
```
