import { EmptyState } from '../components/common';

export function CoursesList() {
  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Courses</h1>
          <p className="page-subtitle">
            Manage your enrolled courses for the current semester.
          </p>
        </div>
      </div>
      <EmptyState
        title="No courses added yet"
        description="Course cards and creation modal will be implemented here."
      />
    </section>
  );
}
