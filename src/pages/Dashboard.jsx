import { useState } from 'react';
import { BookOpen, CheckCircle2, Clock, ListTodo } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ErrorState, SkeletonLoader } from '../components/common';
import {
  DashboardHeroBanner,
  RecentTasksRow,
  StatCard,
  TaskOverviewChart,
  UpcomingDeadlines,
} from '../components/dashboard';
import { TaskFormModal } from '../components/modals';
import { useCoursesContext, useTasksContext } from '../context';
import { ROUTES } from '../utils';

function isCompleted(task) {
  const status = String(task?.status || '').toLowerCase();
  return status === 'completed' || status === 'done' || task?.completed === true;
}

function isInProgress(task) {
  const status = String(task?.status || '').toLowerCase();
  return status === 'in progress' || status === 'in_progress';
}

export function Dashboard({ onOpenQuickAdd, onPlanWeek }) {
  const navigate = useNavigate();
  const {
    tasks = [],
    loading: tasksLoading,
    error: tasksError,
    fetchTasks,
  } = useTasksContext();
  const { courses = [], loading: coursesLoading } = useCoursesContext();
  const [taskModalOpen, setTaskModalOpen] = useState(false);

  const courseCodeById = courses.reduce((acc, course) => {
    acc[String(course.id)] = course.code || course.name;
    return acc;
  }, {});

  const enrichedTasks = tasks.map((task) => ({
    ...task,
    courseCode:
      task.courseCode ||
      task.course ||
      courseCodeById[String(task.courseId)] ||
      'General',
  }));

  const totalTasks = enrichedTasks.length;
  const completedTasks = enrichedTasks.filter(isCompleted).length;
  const inProgressTasks = enrichedTasks.filter(isInProgress).length;
  const todoTasks = Math.max(0, totalTasks - completedTasks - inProgressTasks);
  const weeklyPercent =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const recentTasks = [...enrichedTasks]
    .sort((a, b) =>
      String(b.updatedAt || '').localeCompare(String(a.updatedAt || ''))
    )
    .slice(0, 3);

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const parseDueDate = (value) => {
    if (!value) return null;
    if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value.trim())) {
      const [y, m, d] = value.trim().split('-').map(Number);
      return new Date(y, m - 1, d);
    }
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return null;
    parsed.setHours(0, 0, 0, 0);
    return parsed;
  };

  const upcomingDeadlines = [...enrichedTasks]
    .filter((t) => {
      if (isCompleted(t) || !t?.dueDate) return false;
      const due = parseDueDate(t.dueDate);
      return due !== null && due >= startOfToday;
    })
    .sort((a, b) => parseDueDate(a.dueDate) - parseDueDate(b.dueDate))
    .slice(0, 4);

  const handleCreateTaskClick = () => {
    if (onOpenQuickAdd) {
      onOpenQuickAdd();
    } else {
      setTaskModalOpen(true);
    }
  };

  const handlePlanWeek = () => {
    if (onPlanWeek) {
      onPlanWeek();
    } else {
      navigate(ROUTES.TASKS);
    }
  };

  if ((tasksLoading || coursesLoading) && tasks.length === 0) {
    return (
      <section className="page-container cf-dashboard-page">
        <SkeletonLoader rows={6} />
      </section>
    );
  }

  return (
    <section className="page-container cf-dashboard-page">
      <DashboardHeroBanner
        completedCount={completedTasks}
        weeklyPercent={weeklyPercent}
        heroImageSrc="/assets/hero-planner.png"
        onCreateTask={handleCreateTaskClick}
        onPlanWeek={handlePlanWeek}
      />

      {tasksError && tasks.length === 0 && (
        <ErrorState message={tasksError} onRetry={fetchTasks} />
      )}

      <div className="cf-stats-grid" style={{ marginTop: '1.25rem' }}>
        <StatCard
          label="Total courses"
          value={courses.length}
          caption="Spring semester"
          tone="pink"
          icon={<BookOpen size={18} strokeWidth={2} />}
        />
        <StatCard
          label="Total tasks"
          value={totalTasks}
          caption={`${todoTasks} still to do`}
          tone="blue"
          icon={<ListTodo size={18} strokeWidth={2} />}
        />
        <StatCard
          label="In progress"
          value={inProgressTasks}
          caption={`${
            totalTasks > 0 ? Math.round((inProgressTasks / totalTasks) * 100) : 0
          }% of all tasks`}
          tone="amber"
          icon={<Clock size={18} strokeWidth={2} />}
        />
        <StatCard
          label="Completed"
          value={completedTasks}
          caption={`${weeklyPercent}% completion rate`}
          tone="green"
          icon={<CheckCircle2 size={18} strokeWidth={2} />}
        />
      </div>

      <div className="cf-dashboard-grid">
        <div className="cf-dashboard-main">
          <UpcomingDeadlines tasks={upcomingDeadlines} />
        </div>
        <div className="cf-dashboard-side">
          <TaskOverviewChart
            total={totalTasks}
            todo={todoTasks}
            inProgress={inProgressTasks}
            completed={completedTasks}
          />
        </div>
      </div>

      <RecentTasksRow tasks={recentTasks} />

      <TaskFormModal
        isOpen={taskModalOpen}
        courses={courses}
        onClose={() => setTaskModalOpen(false)}
      />
    </section>
  );
}
