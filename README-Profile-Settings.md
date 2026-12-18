# StudyFlow — Profile & Settings

## Overview

The Profile & Settings module allows students to manage their personal information, customize the application appearance, and configure their study preferences.

**Developed by:** Malak Osama

## Features

- View and update personal information.
- Edit name, email, university, and major.
- Form validation.
- Light and Dark mode.
- Theme synchronization across the application.
- Deadline reminders.
- Course and task notifications.
- Compact task view.
- Reset preferences to default settings.
- Persistent user preferences.
- Loading, error, and success states.
- Responsive design.

## Technologies

- React
- Vite
- JavaScript
- CSS
- Axios
- React Router
- Context API
- Local Storage
- MockAPI

## Installation and Setup

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the URL displayed in the terminal.

Profile & Settings route:

```text
http://localhost:5173/#/profile
```

## Available Scripts

| Command | Description |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run test` | Run unit tests |
| `npm run lint` | Check code quality |

## Project Structure

```text
src/
├── api/
│   ├── axiosClient.js
│   └── profileApi.js
├── components/
│   └── profile/
│       ├── AccountSection.jsx
│       ├── AppearanceSection.jsx
│       ├── NotificationPreferencesSection.jsx
│       ├── ProfileAvatar.jsx
│       ├── ProfileForm.jsx
│       ├── ProfileSummaryCard.jsx
│       ├── SettingsSection.jsx
│       ├── ToggleSwitch.jsx
│       └── index.js
├── context/
│   └── AppContext.jsx
├── hooks/
│   └── useProfile.js
├── pages/
│   ├── ProfileSettings.jsx
│   └── ProfileSettings.css
└── utils/
    ├── profileUtils.js
    ├── preferencesUtils.js
    └── __tests__/
```

## API Integration

The module uses Axios to communicate with the StudyFlow API.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/profile` | Retrieve available profile records |
| GET | `/profile/:id` | Retrieve profile information |
| PUT | `/profile/:id` | Update profile information |

### Profile Fields

| Field | Description |
|---|---|
| `id` | Profile identifier |
| `name` | Student name |
| `fullName` | Student full name |
| `email` | Email address |
| `university` | University name |
| `major` | Academic major |
| `theme` | Selected application theme |

## Environment Configuration

The default API configuration is defined in the API service files.

Custom API URLs can be configured using a `.env` file based on `.env.example`.

```env
VITE_API_BASE_URL=https://6b1b516c11ecea21e8b6f146.mockapi.io
VITE_USER_API_BASE_URL=https://6b1c0ffb11ecea21e8b7dabf.mockapi.io
```

## State Management

The module uses React Context API to manage shared application state, including profile information, the active theme, and study preferences.

The `useProfile` hook handles profile retrieval, updates, validation-related state, and request status.

## User Preferences

| Preference | Functionality | Storage |
|---|---|---|
| Theme | Changes application appearance | API and Local Storage |
| Deadline reminders | Controls deadline notifications | Local Storage |
| Course and task updates | Controls course and task notifications | Local Storage |
| Compact task view | Adjusts task list density | Local Storage |

## Integration

The Profile & Settings module integrates with the following shared application components:

- AppContext
- Header
- Sidebar
- NotificationsPopover
- TasksList
- TasksTable
- Shared API services
- Global styles and theme variables

When merging the module, preserve the existing application routing, context providers, API configuration, and shared component functionality