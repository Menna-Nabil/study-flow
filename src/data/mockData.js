import { TASK_PRIORITY, TASK_STATUS } from '../utils/constants';

export const SEED_COURSES = [
  {
    id: 'cs-301',
    code: 'CS 301',
    name: 'Data Structures & Algorithms',
    instructor: 'Dr. Maya Chen',
    description: 'Trees, graphs, dynamic programming, and algorithmic complexity.',
    color: '#DB2777',
  },
  {
    id: 'math-241',
    code: 'MATH 241',
    name: 'Linear Algebra',
    instructor: 'Prof. David Miller',
    description: 'Vector spaces, eigenvalues, matrix factorizations, and linear maps.',
    color: '#A855F7',
  },
  {
    id: 'psy-210',
    code: 'PSY 210',
    name: 'Cognitive Psychology',
    instructor: 'Dr. Sara Patel',
    description: 'Memory, attention, perception, and decision-making processes.',
    color: '#F97316',
  },
  {
    id: 'des-150',
    code: 'DES 150',
    name: 'Digital Design Studio',
    instructor: 'Prof. Liam Brooks',
    description: 'Visual hierarchy, design systems, and interactive prototyping.',
    color: '#8B5CF6',
  },
];

export const SEED_TASKS = [
  {
    id: 'task-1',
    title: 'Implement Red-Black Tree Insertion',
    description: 'Complete balancing rotations and unit tests.',
    submissionNote: 'Submit zipped source folder on Canvas before 11:59 PM.',
    courseId: 'cs-301',
    courseCode: 'CS 301',
    dueDate: '2026-05-12',
    priority: TASK_PRIORITY.HIGH,
    status: TASK_STATUS.IN_PROGRESS,
    subtasks: [
      { id: 'st-1', title: 'Write left/right rotate helpers', completed: true },
      { id: 'st-2', title: 'Handle recoloring cases', completed: false },
      { id: 'st-3', title: 'Run edge-case unit tests', completed: false },
    ],
    notes: '',
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'task-2',
    title: 'Eigenvalues Problem Set 4',
    description: 'Solve exercises 1-10 from Chapter 5.',
    submissionNote: '',
    courseId: 'math-241',
    courseCode: 'MATH 241',
    dueDate: '2026-05-14',
    priority: TASK_PRIORITY.MEDIUM,
    status: TASK_STATUS.TODO,
    subtasks: [],
    notes: '',
    updatedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
];

export const SEED_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'CS 301 assignment due today',
    timeLabel: '12 minutes ago',
    read: false,
  },
  {
    id: 'notif-2',
    title: 'MATH 241 problem set updated',
    timeLabel: '2 hours ago',
    read: false,
  },
  {
    id: 'notif-3',
    title: 'Weekly study summary ready',
    timeLabel: 'Yesterday',
    read: true,
  },
];
