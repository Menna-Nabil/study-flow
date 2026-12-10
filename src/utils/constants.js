export const ROUTES = {
  DASHBOARD: '/',
  COURSES: '/courses',
  COURSE_DETAILS: '/courses/:courseId',
  TASKS: '/tasks',
  TASK_DETAILS: '/tasks/:taskId',
  PROFILE: '/profile',
};

export const TASK_STATUS = {
  TODO: 'todo',
  IN_PROGRESS: 'in_progress',
  DONE: 'completed',
};

export const TASK_STATUS_LABELS = {
  [TASK_STATUS.TODO]: 'To Do',
  [TASK_STATUS.IN_PROGRESS]: 'In Progress',
  [TASK_STATUS.DONE]: 'Completed',
};

export const TASK_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
};

export const TASK_PRIORITY_LABELS = {
  [TASK_PRIORITY.LOW]: 'Low',
  [TASK_PRIORITY.MEDIUM]: 'Medium',
  [TASK_PRIORITY.HIGH]: 'High',
};

export const SORT_OPTIONS = {
  DUE_DATE: 'dueDate',
  PRIORITY: 'priority',
};

export const COURSE_COLORS = [
  '#DB2777',
  '#A855F7',
  '#F97316',
  '#E11D48',
  '#8B5CF6',
];
