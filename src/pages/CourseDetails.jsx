import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ChevronRight,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { coursesApi } from '../api';
import {
  Badge,
  ConfirmModal,
  EmptyState,
  ErrorState,
  SkeletonLoader,
} from '../components/common';
import { CourseFormModal, TaskFormModal } from '../components/modals';
import { useCoursesContext, useTasksContext } from '../context';
import { ROUTES } from '../utils';

function getCourseBadgeStyle(color) {
  if (typeof color === 'string' && /^#[0-9a-fA-F]{6}$/.test(color.trim())) {
    const hex = color.trim();
    return {
      backgroundColor: `${hex}18`,
      color: hex,
    };
  }
  return undefined;
}

function doesTaskBelongToCourse(task, course) {
  if (!task || !course) return false;
  if (
    task.courseId !== undefined &&
    task.courseId !== null &&
    String(task.courseId) === String(course.id)
  ) {
    return true;
  }

  const courseCode = String(course.code || '').trim().toLowerCase();
  const courseName = String(course.name || '').trim().toLowerCase();
  const taskCourse = String(task.course || task.courseCode || '').trim().toLowerCase();

  if (!taskCourse) return false;
  return (
    (courseCode && taskCourse === courseCode) ||
    (courseName && taskCourse === courseName)
  );
}

function parseTaskDate(dateInput) {
  if (!dateInput) return null;
  if (typeof dateInput === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateInput.trim())) {
    const [year, month, day] = dateInput.trim().split('-').map(Number);
    return new Date(year, month - 1, day);
  }
  const parsed = new Date(dateInput);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function formatTaskDueDate(dateInput) {
  const date = parseTaskDate(dateInput);
  if (!date) return { label: 'No due date', full: 'No due date' };

  const today = new Date();
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const startOfTarget = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.round((startOfTarget - startOfToday) / (1000 * 60 * 60 * 24));

  const full = date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  if (diffDays === 0) return { label: 'Today', full };
  if (diffDays === 1) return { label: 'Tomorrow', full };

  const sameYear = date.getFullYear() === today.getFullYear();
  const label = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(sameYear ? {} : { year: 'numeric' }),
  });

  return { label, full };
}

function getNormalizedStatus(status, completedFlag) {
  if (completedFlag === true) {
    return { key: 'completed', label: 'Completed', isDone: true };
  }
  const value = String(status || '').trim().toLowerCase();
  if (value === 'completed' || value === 'done') {
    return { key: 'completed', label: 'Completed', isDone: true };
  }
  if (value === 'in progress' || value === 'in_progress') {
    return { key: 'in_progress', label: 'In Progress', isDone: false };
  }
  return { key: 'todo', label: 'To Do', isDone: false };
}

function getNormalizedPriority(priority) {
  const value = String(priority || '').trim().toLowerCase();
  if (value === 'high') return { variant: 'high', label: 'High' };
  if (value === 'low') return { variant: 'low', label: 'Low' };
  return { variant: 'medium', label: 'Medium' };
}

export function CourseDetails() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const {
    courses = [],
    loading: coursesLoading,
    error: coursesError,
    fetchCourses,
    updateCourse,
    deleteCourse,
  } = useCoursesContext();

  const {
    tasks = [],
    loading: tasksLoading,
    addTask,
  } = useTasksContext();

  const [fetchedRecord, setFetchedRecord] = useState({
    id: null,
    course: null,
    error: null,
  });

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [actionFeedback, setActionFeedback] = useState(null);

  const courseFromContext = useMemo(
    () => courses.find((item) => String(item.id) === String(courseId)) || null,
    [courses, courseId]
  );

  useEffect(() => {
    if (courseFromContext || coursesLoading || !courseId) {
      return undefined;
    }

    let cancelled = false;

    coursesApi
      .getById(courseId)
      .then((data) => {
        if (!cancelled) {
          setFetchedRecord({ id: courseId, course: data || null, error: null });
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setFetchedRecord({
            id: courseId,
            course: null,
            error: err?.message || null,
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [courseId, courseFromContext, coursesLoading]);

  const fetchedCourse =
    fetchedRecord.id === courseId ? fetchedRecord.course : null;
  const singleError =
    fetchedRecord.id === courseId ? fetchedRecord.error : null;
  const fetchingSingle =
    !courseFromContext &&
    !coursesLoading &&
    Boolean(courseId) &&
    fetchedRecord.id !== courseId;

  useEffect(() => {
    if (!actionFeedback) return undefined;
    const timer = setTimeout(() => setActionFeedback(null), 3500);
    return () => clearTimeout(timer);
  }, [actionFeedback]);

  const course = courseFromContext || fetchedCourse;

  const courseTasks = useMemo(() => {
    if (!course) return [];
    return tasks
      .filter((task) => doesTaskBelongToCourse(task, course))
      .sort((a, b) => {
        const dateA = parseTaskDate(a.dueDate)?.getTime() ?? Number.MAX_SAFE_INTEGER;
        const dateB = parseTaskDate(b.dueDate)?.getTime() ?? Number.MAX_SAFE_INTEGER;
        if (dateA !== dateB) return dateA - dateB;
        return String(a.title || '').localeCompare(String(b.title || ''));
      });
  }, [tasks, course]);

  const completedCount = useMemo(
    () =>
      courseTasks.filter(
        (task) => getNormalizedStatus(task.status, task.completed).isDone
      ).length,
    [courseTasks]
  );

  const defaultTaskForCourse = useMemo(
    () =>
      course
        ? {
            course: course.code || course.name,
          }
        : null,
    [course]
  );

  const modalCourses = useMemo(() => {
    if (!course) return courses;
    const exists = courses.some((c) => String(c.id) === String(course.id));
    return exists ? courses : [course, ...courses];
  }, [courses, course]);

  const handleEditCourse = async (payload) => {
    const updated = await updateCourse(course.id, payload);
    if (updated) {
      setFetchedRecord({ id: courseId, course: updated, error: null });
    }
    setActionFeedback({
      type: 'success',
      message: `"${payload.name}" updated successfully.`,
    });
  };

  const handleAddTaskToCourse = async (payload) => {
    const matchedCourse =
      modalCourses.find(
        (c) => c?.code === payload.course || c?.name === payload.course
      ) || course;

    await addTask({
      ...payload,
      courseCode: payload.course,
      ...(matchedCourse ? { courseId: String(matchedCourse.id) } : {}),
      updatedAt: new Date().toISOString(),
    });

    setActionFeedback({
      type: 'success',
      message: `"${payload.title}" added to ${course.code || course.name}.`,
    });
  };

  const handleConfirmDelete = async () => {
    if (!course) return;
    setConfirmDeleteOpen(false);
    try {
      await deleteCourse(course.id);
      navigate(ROUTES.COURSES);
    } catch (err) {
      setActionFeedback({
        type: 'error',
        message: err?.message || 'Unable to delete course.',
      });
    }
  };

  if ((coursesLoading && courses.length === 0) || fetchingSingle) {
    return (
      <section className="cf-course-details-page">
        <SkeletonLoader rows={6} />
      </section>
    );
  }

  if (coursesError && !course) {
    return (
      <section className="cf-course-details-page">
        <ErrorState message={coursesError || singleError} onRetry={fetchCourses} />
      </section>
    );
  }

  if (!course) {
    return (
      <section className="cf-course-details-page">
        <EmptyState
          title="Course not found"
          description="This course may have been deleted or the link is incorrect."
          action={
            <Link to={ROUTES.COURSES} className="btn btn-secondary">
              Back to Courses
            </Link>
          }
        />
      </section>
    );
  }

  const accentColor = course.color || 'var(--color-primary)';
  const badgeStyle = getCourseBadgeStyle(course.color);
  const courseCode = course.code?.trim() || 'COURSE';
  const courseName = course.name?.trim() || 'Untitled Course';

  return (
    <section
      className="cf-course-details-page"
      aria-labelledby="course-details-heading"
    >
      <nav className="cf-course-breadcrumb" aria-label="Breadcrumb">
        <Link to={ROUTES.COURSES}>Courses</Link>
        <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
        <span>{courseCode}</span>
      </nav>

      {actionFeedback ? (
        <div
          className={`cf-courses-feedback ${
            actionFeedback.type === 'error' ? 'is-error' : 'is-success'
          }`}
          role="status"
          aria-live="polite"
        >
          <span className="cf-courses-feedback__text">
            {actionFeedback.type === 'success' ? (
              <CheckCircle2 size={16} strokeWidth={2.2} aria-hidden="true" />
            ) : null}
            <span>{actionFeedback.message}</span>
          </span>
          <button
            type="button"
            className="btn-link"
            onClick={() => setActionFeedback(null)}
          >
            Dismiss
          </button>
        </div>
      ) : null}

      <article className="card cf-course-hero">
        <div
          className="cf-course-hero__bar"
          style={{ backgroundColor: accentColor }}
          aria-hidden="true"
        />

        <div className="cf-course-hero__content">
          <div className="cf-course-hero__top">
            <span className="course-card__code" style={badgeStyle}>
              {courseCode}
            </span>

            <div className="cf-course-hero__actions">
              <button
                type="button"
                className="btn btn-secondary cf-course-hero__edit-btn"
                onClick={() => setEditModalOpen(true)}
              >
                <Pencil size={15} strokeWidth={1.9} aria-hidden="true" />
                <span>Edit</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary course-card__icon-btn course-card__icon-btn--danger"
                aria-label={`Delete "${courseName}"`}
                title="Delete course"
                onClick={() => setConfirmDeleteOpen(true)}
              >
                <Trash2 size={15} strokeWidth={1.9} aria-hidden="true" />
              </button>
            </div>
          </div>

          <h1 id="course-details-heading" className="cf-course-hero__title">
            {courseName}
          </h1>

          <p className="cf-course-hero__instructor">
            Instructor · {course.instructor?.trim() || 'Not assigned'}
          </p>

          <p className="cf-course-hero__description">
            {course.description?.trim() ||
              'No description provided for this course yet.'}
          </p>
        </div>
      </article>

      <div className="cf-course-tasks-section">
        <div className="cf-course-tasks-header">
          <div>
            <h2 className="cf-course-tasks-header__title">Course tasks</h2>
            <p className="cf-course-tasks-header__subtitle">
              {courseTasks.length} {courseTasks.length === 1 ? 'task' : 'tasks'} ·{' '}
              {completedCount} completed
            </p>
          </div>

          <button
            type="button"
            className="cf-courses-create-btn"
            onClick={() => setTaskModalOpen(true)}
          >
            <Plus size={16} strokeWidth={2.4} aria-hidden="true" />
            <span>Add task to course</span>
          </button>
        </div>

        {tasksLoading && tasks.length === 0 ? (
          <SkeletonLoader rows={4} />
        ) : courseTasks.length === 0 ? (
          <EmptyState
            title="No tasks for this course yet"
            description={`Add your first assignment, quiz, or project for ${courseCode}.`}
            action={
              <button
                type="button"
                className="cf-courses-create-btn"
                onClick={() => setTaskModalOpen(true)}
              >
                <Plus size={16} strokeWidth={2.4} aria-hidden="true" />
                <span>Add task to course</span>
              </button>
            }
          />
        ) : (
          <div className="cf-course-tasks-card">
            <div className="cf-course-tasks-scroll">
              <table className="cf-course-tasks-table">
                <thead>
                  <tr>
                    <th scope="col">Task</th>
                    <th scope="col">Due date</th>
                    <th scope="col">Priority</th>
                    <th scope="col">Status</th>
                    <th className="cf-course-tasks-chevron-col" scope="col">
                      <span className="cf-sr-only">Open task</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {courseTasks.map((task) => {
                    const statusInfo = getNormalizedStatus(
                      task.status,
                      task.completed
                    );
                    const priorityInfo = getNormalizedPriority(task.priority);
                    const dueInfo = formatTaskDueDate(task.dueDate);
                    const taskTitle = task.title?.trim() || 'Untitled task';
                    const taskPath = `/tasks/${task.id}`;

                    return (
                      <tr
                        key={task.id}
                        className="cf-course-task-row"
                        onClick={() => navigate(taskPath)}
                      >
                        <td>
                          <Link
                            to={taskPath}
                            className={`cf-course-task-link${
                              statusInfo.isDone ? ' is-done' : ''
                            }`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            {taskTitle}
                          </Link>
                        </td>

                        <td>
                          <span className="cf-course-task-due" title={dueInfo.full}>
                            <Calendar
                              size={14}
                              strokeWidth={1.9}
                              aria-hidden="true"
                            />
                            <span>{dueInfo.label}</span>
                          </span>
                        </td>

                        <td>
                          <Badge variant={priorityInfo.variant}>
                            {priorityInfo.label}
                          </Badge>
                        </td>

                        <td>
                          <span
                            className={`cf-course-status-pill cf-course-status-pill--${statusInfo.key}`}
                          >
                            <span
                              className="cf-course-status-pill__dot"
                              aria-hidden="true"
                            />
                            <span>{statusInfo.label}</span>
                          </span>
                        </td>

                        <td className="cf-course-tasks-chevron-col">
                          <Link
                            to={taskPath}
                            className="cf-course-task-chevron"
                            aria-label={`View details for "${taskTitle}"`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <ChevronRight
                              size={16}
                              strokeWidth={2}
                              aria-hidden="true"
                            />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <CourseFormModal
        isOpen={editModalOpen}
        initialCourse={course}
        onClose={() => setEditModalOpen(false)}
        onSubmit={handleEditCourse}
      />

      <TaskFormModal
        isOpen={taskModalOpen}
        initialTask={defaultTaskForCourse}
        courses={modalCourses}
        onClose={() => setTaskModalOpen(false)}
        onSubmit={handleAddTaskToCourse}
      />

      <ConfirmModal
        isOpen={confirmDeleteOpen}
        title="Delete course"
        message={`Are you sure you want to delete "${courseName}"? This action cannot be undone.`}
        confirmLabel="Delete course"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmDeleteOpen(false)}
      />
    </section>
  );
}
