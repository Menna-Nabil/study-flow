import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import {
  ConfirmModal,
  EmptyState,
  ErrorState,
  SkeletonLoader,
} from '../components/common';
import { TaskFormModal } from '../components/modals';
import { TaskFiltersBar, TasksTable } from '../components/tasks';
import '../components/tasks/tasksList.css';
import { useCoursesContext, useTasksContext } from '../context';
import { useDebounce } from '../hooks';

function normalizeStatusLabel(status, completedFlag) {
  if (completedFlag === true) return 'Completed';
  const value = String(status || '').trim().toLowerCase();
  if (value === 'completed' || value === 'done') return 'Completed';
  if (value === 'in progress' || value === 'in_progress') return 'In Progress';
  return 'To Do';
}

function normalizePriorityLabel(priority) {
  const value = String(priority || '').trim().toLowerCase();
  if (value === 'high') return 'High';
  if (value === 'low') return 'Low';
  return 'Medium';
}

function getPriorityRank(priority) {
  const normalized = normalizePriorityLabel(priority);
  if (normalized === 'High') return 3;
  if (normalized === 'Medium') return 2;
  return 1;
}

function getDueTimestamp(dueDate) {
  if (!dueDate) return null;
  if (typeof dueDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dueDate.trim())) {
    const [year, month, day] = dueDate.trim().split('-').map(Number);
    return new Date(year, month - 1, day).getTime();
  }
  const time = new Date(dueDate).getTime();
  return Number.isNaN(time) ? null : time;
}

export function TasksList() {
  const {
    tasks = [],
    loading,
    error,
    fetchTasks,
    addTask,
    updateTask,
    deleteTask,
  } = useTasksContext();
  const { courses = [] } = useCoursesContext();

  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 200);
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [courseFilter, setCourseFilter] = useState('all');
  const [sortBy, setSortBy] = useState('dueDateAsc');

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  const courseCodeById = useMemo(() => {
    return courses.reduce((acc, course) => {
      acc[String(course.id)] = course.code || course.name;
      return acc;
    }, {});
  }, [courses]);

  const enrichedTasks = useMemo(() => {
    return tasks.map((task) => ({
      ...task,
      resolvedCourse:
        task.course ||
        task.courseCode ||
        courseCodeById[String(task.courseId)] ||
        'General',
    }));
  }, [tasks, courseCodeById]);

  const courseOptions = useMemo(() => {
    const uniqueCodes = new Set();
    courses.forEach((course) => {
      const code = course?.code || course?.name;
      if (code) uniqueCodes.add(code);
    });
    enrichedTasks.forEach((task) => {
      if (task.resolvedCourse) uniqueCodes.add(task.resolvedCourse);
    });
    return Array.from(uniqueCodes).sort((a, b) => a.localeCompare(b));
  }, [courses, enrichedTasks]);

  const modalCourses = useMemo(() => {
    const knownCodes = new Set(
      courses.map((c) => (typeof c === 'string' ? c : c?.code || c?.name))
    );
    const extraCourses = courseOptions
      .filter((code) => !knownCodes.has(code))
      .map((code) => ({ id: code, code, name: code }));
    return [...courses, ...extraCourses];
  }, [courses, courseOptions]);

  const filteredTasks = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    const matches = enrichedTasks.filter((task) => {
      if (query && !String(task.title || '').toLowerCase().includes(query)) {
        return false;
      }
      if (
        statusFilter !== 'all' &&
        normalizeStatusLabel(task.status, task.completed) !== statusFilter
      ) {
        return false;
      }
      if (
        priorityFilter !== 'all' &&
        normalizePriorityLabel(task.priority) !== priorityFilter
      ) {
        return false;
      }
      if (courseFilter !== 'all' && task.resolvedCourse !== courseFilter) {
        return false;
      }
      return true;
    });

    return [...matches].sort((a, b) => {
      if (sortBy === 'titleAsc') {
        return String(a.title || '').localeCompare(String(b.title || ''));
      }

      if (sortBy === 'priorityDesc') {
        const diff = getPriorityRank(b.priority) - getPriorityRank(a.priority);
        if (diff !== 0) return diff;
      }

      const timeA = getDueTimestamp(a.dueDate);
      const timeB = getDueTimestamp(b.dueDate);

      if (timeA === null && timeB === null) {
        return String(a.title || '').localeCompare(String(b.title || ''));
      }
      if (timeA === null) return 1;
      if (timeB === null) return -1;

      return sortBy === 'dueDateDesc' ? timeB - timeA : timeA - timeB;
    });
  }, [
    enrichedTasks,
    debouncedSearch,
    statusFilter,
    priorityFilter,
    courseFilter,
    sortBy,
  ]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    statusFilter !== 'all' ||
    priorityFilter !== 'all' ||
    courseFilter !== 'all';

  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setPriorityFilter('all');
    setCourseFilter('all');
  };

  const handleOpenCreate = () => {
    setEditingTask(null);
    setFormModalOpen(true);
  };

  const handleOpenEdit = (task) => {
    setEditingTask({
      ...task,
      course: task.resolvedCourse,
      priority: normalizePriorityLabel(task.priority),
      status: normalizeStatusLabel(task.status, task.completed),
    });
    setFormModalOpen(true);
  };

  const handleCloseForm = () => {
    setFormModalOpen(false);
    setEditingTask(null);
  };

  const handleFormSubmit = async (payload, initialTask) => {
    const matchedCourse = courses.find(
      (c) => c?.code === payload.course || c?.name === payload.course
    );
    const fullPayload = {
      ...payload,
      courseCode: payload.course,
      ...(matchedCourse ? { courseId: String(matchedCourse.id) } : {}),
      updatedAt: new Date().toISOString(),
    };

    if (initialTask?.id) {
      await updateTask(initialTask.id, fullPayload);
    } else {
      await addTask(fullPayload);
    }
  };

  const handleToggleComplete = async (task) => {
    const isDone =
      normalizeStatusLabel(task.status, task.completed) === 'Completed';
    const nextStatus = isDone ? 'To Do' : 'Completed';
    await updateTask(task.id, {
      status: nextStatus,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleConfirmDelete = async () => {
    if (!deletingTask) return;
    const targetId = deletingTask.id;
    setDeletingTask(null);
    await deleteTask(targetId);
  };

  return (
    <section className="cf-tasks-page" aria-labelledby="all-tasks-heading">
      <div className="cf-tasks-header">
        <div>
          <h1 id="all-tasks-heading" className="cf-tasks-header__title">
            All Tasks
          </h1>
          <p className="cf-tasks-header__subtitle">
            Stay on top of assignments, projects, and deadlines.
          </p>
        </div>

        <button
          type="button"
          className="cf-tasks-create-btn"
          onClick={handleOpenCreate}
        >
          <Plus size={16} strokeWidth={2.4} aria-hidden="true" />
          <span>Create task</span>
        </button>
      </div>

      {error && tasks.length > 0 ? (
        <div className="cf-tasks-banner" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={fetchTasks}
          >
            Retry
          </button>
        </div>
      ) : null}

      <TaskFiltersBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        priorityFilter={priorityFilter}
        onPriorityChange={setPriorityFilter}
        courseFilter={courseFilter}
        onCourseChange={setCourseFilter}
        courseOptions={courseOptions}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {loading && tasks.length === 0 ? (
        <SkeletonLoader rows={6} />
      ) : error && tasks.length === 0 ? (
        <ErrorState message={error} onRetry={fetchTasks} />
      ) : tasks.length === 0 ? (
        <EmptyState
          title="No tasks yet"
          description="Create your first task to start tracking deadlines and progress."
          action={
            <button
              type="button"
              className="cf-tasks-create-btn"
              onClick={handleOpenCreate}
            >
              <Plus size={16} strokeWidth={2.4} aria-hidden="true" />
              <span>Create task</span>
            </button>
          }
        />
      ) : filteredTasks.length === 0 ? (
        <EmptyState
          title="No matching tasks"
          description="Try adjusting your search or filter selections."
          action={
            hasActiveFilters ? (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleResetFilters}
              >
                Clear filters
              </button>
            ) : null
          }
        />
      ) : (
        <TasksTable
          tasks={filteredTasks}
          onToggleComplete={handleToggleComplete}
          onEdit={handleOpenEdit}
          onDelete={(task) => setDeletingTask(task)}
        />
      )}

      <TaskFormModal
        isOpen={formModalOpen}
        onClose={handleCloseForm}
        onSubmit={handleFormSubmit}
        initialTask={editingTask}
        courses={modalCourses}
      />

      <ConfirmModal
        isOpen={Boolean(deletingTask)}
        title="Delete task"
        message={`Are you sure you want to delete "${deletingTask?.title || 'this task'}"? This action cannot be undone.`}
        confirmLabel="Delete task"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingTask(null)}
      />
    </section>
  );
}
