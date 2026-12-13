import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Plus } from 'lucide-react';
import {
  ConfirmModal,
  EmptyState,
  ErrorState,
  SkeletonLoader,
} from '../components/common';
import { CourseCard } from '../components/courses';
import { CourseFormModal } from '../components/modals';
import { useCoursesContext, useTasksContext } from '../context';

function isTaskCompleted(task) {
  if (task?.completed === true) return true;
  const status = String(task?.status || '').trim().toLowerCase();
  return status === 'completed' || status === 'done';
}

function doesTaskBelongToCourse(task, course) {
  if (!task || !course) return false;
  if (task.courseId !== undefined && task.courseId !== null && String(task.courseId) === String(course.id)) {
    return true;
  }

  const courseCode = String(course.code || '').trim().toLowerCase();
  const courseName = String(course.name || '').trim().toLowerCase();
  const taskCourse = String(task.course || task.courseCode || '').trim().toLowerCase();

  if (!taskCourse) return false;
  return (courseCode && taskCourse === courseCode) || (courseName && taskCourse === courseName);
}

export function CoursesList() {
  const {
    courses = [],
    loading,
    error,
    fetchCourses,
    addCourse,
    updateCourse,
    deleteCourse,
  } = useCoursesContext();
  const { tasks = [] } = useTasksContext();

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [deletingCourse, setDeletingCourse] = useState(null);
  const [actionFeedback, setActionFeedback] = useState(null);

  useEffect(() => {
    if (!actionFeedback) return undefined;
    const timer = setTimeout(() => setActionFeedback(null), 3500);
    return () => clearTimeout(timer);
  }, [actionFeedback]);

  const taskStatsByCourseId = useMemo(() => {
    const stats = {};
    courses.forEach((course) => {
      const linkedTasks = tasks.filter((task) => doesTaskBelongToCourse(task, course));
      stats[String(course.id)] = {
        total: linkedTasks.length,
        completed: linkedTasks.filter(isTaskCompleted).length,
      };
    });
    return stats;
  }, [courses, tasks]);

  const handleOpenCreate = () => {
    setEditingCourse(null);
    setFormModalOpen(true);
  };

  const handleOpenEdit = (course) => {
    setEditingCourse(course);
    setFormModalOpen(true);
  };

  const handleCloseForm = () => {
    setFormModalOpen(false);
    setEditingCourse(null);
  };

  const handleFormSubmit = async (payload, initialCourse) => {
    if (initialCourse?.id) {
      await updateCourse(initialCourse.id, payload);
      setActionFeedback({
        type: 'success',
        message: `"${payload.name}" updated successfully.`,
      });
    } else {
      await addCourse(payload);
      setActionFeedback({
        type: 'success',
        message: `"${payload.name}" added to your courses.`,
      });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingCourse) return;
    const target = deletingCourse;
    setDeletingCourse(null);
    try {
      await deleteCourse(target.id);
      setActionFeedback({
        type: 'success',
        message: `"${target.name || target.code}" deleted.`,
      });
    } catch (err) {
      setActionFeedback({
        type: 'error',
        message: err?.message || 'Unable to delete course.',
      });
    }
  };

  return (
    <section className="cf-courses-page" aria-labelledby="my-courses-heading">
      <div className="cf-courses-header">
        <div>
          <h1 id="my-courses-heading" className="cf-courses-header__title">
            My Courses
          </h1>
          <p className="cf-courses-header__subtitle">
            Manage your enrolled courses and coursework.
          </p>
        </div>

        <button
          type="button"
          className="cf-tasks-create-btn"
          onClick={handleOpenCreate}
        >
          <Plus size={16} strokeWidth={2.4} aria-hidden="true" />
          <span>Add new course</span>
        </button>
      </div>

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

      {error && courses.length > 0 ? (
        <div className="cf-courses-banner" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={fetchCourses}
          >
            Retry
          </button>
        </div>
      ) : null}

      {courses.length > 0 ? (
        <div className="cf-courses-meta-bar">
          <span className="cf-courses-count">
            {courses.length} {courses.length === 1 ? 'course' : 'courses'}
          </span>
        </div>
      ) : null}

      {loading && courses.length === 0 ? (
        <SkeletonLoader rows={6} />
      ) : error && courses.length === 0 ? (
        <ErrorState message={error} onRetry={fetchCourses} />
      ) : courses.length === 0 ? (
        <EmptyState
          title="No courses yet"
          description="Add your first course to organize lectures, assignments, and deadlines."
          action={
            <button
              type="button"
              className="cf-tasks-create-btn"
              onClick={handleOpenCreate}
            >
              <Plus size={16} strokeWidth={2.4} aria-hidden="true" />
              <span>Add new course</span>
            </button>
          }
        />
      ) : (
        <div className="cf-courses-grid">
          {courses.map((course) => {
            const stats = taskStatsByCourseId[String(course.id)] || {
              total: 0,
              completed: 0,
            };
            return (
              <CourseCard
                key={course.id}
                course={course}
                taskCount={stats.total}
                completedCount={stats.completed}
                onEdit={handleOpenEdit}
                onDelete={(target) => setDeletingCourse(target)}
              />
            );
          })}
        </div>
      )}

      <CourseFormModal
        isOpen={formModalOpen}
        initialCourse={editingCourse}
        onClose={handleCloseForm}
        onSubmit={handleFormSubmit}
      />

      <ConfirmModal
        isOpen={Boolean(deletingCourse)}
        title="Delete course"
        message={`Are you sure you want to delete "${deletingCourse?.name || deletingCourse?.code || 'this course'}"? This action cannot be undone.`}
        confirmLabel="Delete course"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingCourse(null)}
      />
    </section>
  );
}
