import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import {
  CourseFormModal,
  QuickAddModal,
  TaskFormModal,
} from '../components/modals';
import { useCoursesContext } from '../context';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

export function MainLayout() {
  const { courses } = useCoursesContext();
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [courseModalOpen, setCourseModalOpen] = useState(false);

  const handleOpenNewTask = () => {
    setQuickAddOpen(false);
    setTaskModalOpen(true);
  };

  const handleOpenNewCourse = () => {
    setQuickAddOpen(false);
    setCourseModalOpen(true);
  };

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-main">
        <Header onQuickAdd={() => setQuickAddOpen(true)} />
        <main className="app-content">
          <div className="page-container">
            <Outlet />
          </div>
        </main>
      </div>

      <QuickAddModal
        isOpen={quickAddOpen}
        onClose={() => setQuickAddOpen(false)}
        onSelectNewTask={handleOpenNewTask}
        onSelectNewCourse={handleOpenNewCourse}
      />
      <TaskFormModal
        isOpen={taskModalOpen}
        courses={courses}
        onClose={() => setTaskModalOpen(false)}
      />
      <CourseFormModal
        isOpen={courseModalOpen}
        onClose={() => setCourseModalOpen(false)}
      />
    </div>
  );
}