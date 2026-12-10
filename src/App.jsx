import { BrowserRouter, Route, Routes } from 'react-router-dom';
import {
  AppProvider,
  CoursesProvider,
  NotificationsProvider,
  TasksProvider,
} from './context';
import { MainLayout } from './layouts';
import {
  CourseDetails,
  CoursesList,
  Dashboard,
  NotFound,
  ProfileSettings,
  TaskDetails,
  TasksList,
} from './pages';
import { ROUTES } from './utils';

export function App() {
  return (
    <AppProvider>
      <NotificationsProvider>
        <CoursesProvider>
          <TasksProvider>
            <BrowserRouter>
              <Routes>
                <Route element={<MainLayout />}>
                  <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
                  <Route path={ROUTES.COURSES} element={<CoursesList />} />
                  <Route path={ROUTES.COURSE_DETAILS} element={<CourseDetails />} />
                  <Route path={ROUTES.TASKS} element={<TasksList />} />
                  <Route path={ROUTES.TASK_DETAILS} element={<TaskDetails />} />
                  <Route path={ROUTES.PROFILE} element={<ProfileSettings />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </TasksProvider>
        </CoursesProvider>
      </NotificationsProvider>
    </AppProvider>
  );
}

export default App;
