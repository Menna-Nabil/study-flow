
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';

import {
  ConfirmModal,
  EmptyState,
  ErrorState,
  SkeletonLoader,
} from '../components/common';

import { useCoursesContext, useTasksContext } from '../context';
import { ROUTES } from '../utils';
import { TaskDetailsHeader } from '../components/tasks/TaskDetailsHeader';
import { TaskDescription } from '../components/tasks/TaskDescription';
import { TaskSubtasks } from '../components/tasks/TaskSubtasks';
import { TaskNotes } from '../components/tasks/TaskNotes';
import { TaskDetailsSidebar } from '../components/tasks/TaskDetailsSidebar';


/* ---------- helpers ---------- */

function normalizeStatusLabel(status, completedFlag) {
  if (completedFlag === true) return 'Completed';

  const value = String(status || '').trim().toLowerCase();

  if (value === 'completed' || value === 'done')
    return 'Completed';

  if (value === 'in progress' || value === 'in_progress')
    return 'In Progress';

  return 'To Do';
}

function normalizePriorityLabel(priority) {
  const value = String(priority || '').trim().toLowerCase();

  if (value === 'high') return 'High';
  if (value === 'low') return 'Low';

  return 'Medium';
}

function parseDate(value) {
  if (!value) return null;

  if (
    typeof value === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(value.trim())
  ) {
    const [y, m, d] = value.trim().split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
}

function formatDate(value) {
  const date = parseDate(value);

  return date
    ? date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : '—';
}

function formatRelative(value) {
  const date = parseDate(value);

  if (!date) return 'recently';

  const minutes = Math.round(
    (Date.now() - date.getTime()) / 60000
  );

  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.round(minutes / 60);

  if (hours < 24)
    return `${hours} hour${hours === 1 ? '' : 's'} ago`;

  const days = Math.round(hours / 24);

  if (days < 7)
    return `${days} day${days === 1 ? '' : 's'} ago`;

  return formatDate(value);
}

function getDueLabel(dueDate, status) {
  const due = parseDate(dueDate);

  if (!due || status === 'Completed') return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const diff = Math.round(
    (due - today) / 86400000
  );

  if (diff < 0)
    return {
      text: `Overdue by ${-diff}d`,
      className: 'badge--overdue',
    };

  if (diff === 0)
    return {
      text: 'Due today',
      className: 'badge--warning',
    };

  if (diff <= 3)
    return {
      text: `Due in ${diff}d`,
      className: 'badge--warning',
    };

  return null;
}


/* ---------- page ---------- */

export function TaskDetails() {
  const { taskId } = useParams();
  const navigate = useNavigate();

  const {
    tasks = [],
    loading,
    error,
    fetchTasks,
    updateTask,
    deleteTask,
  } = useTasksContext();

  const { courses = [] } = useCoursesContext();

  const task = useMemo(
    () => tasks.find(
      (t) => String(t.id) === String(taskId)
    ),
    [tasks, taskId]
  );

  const [editing, setEditing] = useState(false);

  const [draft, setDraft] = useState({
    title: '',
    description: '',
    submissionNote: '',
  });

  const [notes, setNotes] = useState('');
  const [newSubtask, setNewSubtask] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [prevStatus, setPrevStatus] = useState('To Do');


  // Reset local fields when a different task is opened

  useEffect(() => {
    setEditing(false);
    setNewSubtask('');
    setNotes(task?.notes || '');

  }, [taskId, task?.id]);


  // Course options

  const courseCodeById = useMemo(
    () =>
      courses.reduce((acc, c) => {
        acc[String(c.id)] = c.code || c.name;
        return acc;
      }, {}),
    [courses]
  );

  const courseOptions = useMemo(() => {
    const set = new Set();

    courses.forEach((c) => {
      const code = c?.code || c?.name;

      if (code) set.add(code);
    });

    if (task) {
      const current =
        task.course ||
        task.courseCode ||
        courseCodeById[String(task.courseId)];

      if (current) set.add(current);
    }

    return Array.from(set).sort(
      (a, b) => a.localeCompare(b)
    );

  }, [courses, task, courseCodeById]);


  // Loading / Error / Not Found

  if (loading && tasks.length === 0)
    return <SkeletonLoader rows={6} />;

  if (error && tasks.length === 0) {
    return (
      <ErrorState
        message={error}
        onRetry={fetchTasks}
      />
    );
  }

  if (!task) {
    return (
      <EmptyState
        title="Task not found"
        description="This task may have been deleted or the link is incorrect."
        action={
          <Link
            to={ROUTES.TASKS}
            className="btn btn-secondary"
          >
            Back to Tasks
          </Link>
        }
      />
    );
  }


  // Derived values

  const status = normalizeStatusLabel(
    task.status,
    task.completed
  );

  const priority = normalizePriorityLabel(task.priority);

  const course =
    task.course ||
    task.courseCode ||
    courseCodeById[String(task.courseId)] ||
    'General';

  const subtasks = Array.isArray(task.subtasks)
    ? task.subtasks
    : [];

  const completedCount = subtasks.filter(
    (s) => s.completed
  ).length;

  const progress = subtasks.length
    ? (completedCount / subtasks.length) * 100
    : 0;

  const dueLabel = getDueLabel(task.dueDate, status);


  // Actions

  const save = (changes) =>
    updateTask(task.id, {
      ...changes,
      updatedAt: new Date().toISOString(),
    });

  const changeStatus = (next) =>
    save({
      status: next,
      completed: next === 'Completed',
    });

  const handleStatusCheckbox = (checked) => {
    if (checked) {
      setPrevStatus(status);
      changeStatus('Completed');
    } else {
      changeStatus(
        prevStatus === 'Completed'
          ? 'To Do'
          : prevStatus
      );
    }
  };

  const changeCourse = (code) => {
    const matched = courses.find(
      (c) => c?.code === code || c?.name === code
    );

    save({
      course: code,
      courseCode: code,
      ...(matched
        ? { courseId: String(matched.id) }
        : {}),
    });
  };

  const startEditing = () => {
    setDraft({
      title: task.title || '',
      description: task.description || '',
      submissionNote: task.submissionNote || '',
    });

    setEditing(true);
  };

  const handleEditToggle = async () => {
    if (!editing) return startEditing();

    const title = draft.title.trim() || task.title;

    await save({
      title,
      description: draft.description,
      submissionNote: draft.submissionNote,
    });

    setEditing(false);
  };

  const toggleSubtask = (id) =>
    save({
      subtasks: subtasks.map((s) =>
        s.id === id
          ? { ...s, completed: !s.completed }
          : s
      ),
    });

  const addSubtask = () => {
    const title = newSubtask.trim();

    if (!title) return;

    save({
      subtasks: [
        ...subtasks,
        {
          id: Date.now(),
          title,
          completed: false,
        },
      ],
    });

    setNewSubtask('');
  };

  const deleteSubtask = (id) =>
    save({
      subtasks: subtasks.filter(
        (s) => s.id !== id
      ),
    });

  const saveNotes = () => {
    if (notes !== (task.notes || '')) {
      save({ notes });
    }
  };

  const handleConfirmDelete = async () => {
    setConfirmDelete(false);

    await deleteTask(task.id);

    navigate(ROUTES.TASKS);
  };


  // Render

  return (
    <section className="task-details-page">

      <div className="task-details-breadcrumb">
        <Link to={ROUTES.TASKS}>Tasks</Link>
        <span>/</span>
        <span>{task.title}</span>
      </div>


      <div className="task-details-layout">

        {/* Main Content */}

        <main className="task-details-main card">

          <TaskDetailsHeader
            task={task}
            course={course}
            priority={priority}
            dueLabel={dueLabel}
            status={status}
            editing={editing}
            draft={draft}
            setDraft={setDraft}
            onStatusCheckbox={handleStatusCheckbox}
            createdLabel={formatDate(task.createdAt)}
            updatedLabel={formatRelative(task.updatedAt)}
          />

          <TaskDescription
            task={task}
            editing={editing}
            draft={draft}
            setDraft={setDraft}
          />

          <TaskSubtasks
            subtasks={subtasks}
            completedCount={completedCount}
            progress={progress}
            newSubtask={newSubtask}
            setNewSubtask={setNewSubtask}
            onToggle={toggleSubtask}
            onAdd={addSubtask}
            onDelete={deleteSubtask}
          />

          <TaskNotes
            notes={notes}
            setNotes={setNotes}
            saveNotes={saveNotes}
          />

        </main>


        {/* Sidebar */}

        <TaskDetailsSidebar
          status={status}
          priority={priority}
          course={course}
          courseOptions={courseOptions}
          task={task}
          editing={editing}
          onStatusChange={changeStatus}
          onPriorityChange={(value) =>
            save({ priority: value })
          }
          onCourseChange={changeCourse}
          onDueDateChange={(value) =>
            save({ dueDate: value })
          }
          onEditToggle={handleEditToggle}
          onDelete={() => setConfirmDelete(true)}
        />

      </div>


      {/* Delete Confirmation */}

      <ConfirmModal
        isOpen={confirmDelete}
        title="Delete task"
        message={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
        confirmLabel="Delete task"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmDelete(false)}
      />

    </section>
  );
}
