import { useAppContext } from '../context';

export function ProfileSettings() {
  const { student } = useAppContext();

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Profile &amp; Settings</h1>
          <p className="page-subtitle">
            Manage your student profile, semester, and notification preferences.
          </p>
        </div>
      </div>
      <div className="card">
        <p>
          <strong>Student:</strong> {student.name}
        </p>
        <p>
          <strong>Semester:</strong> {student.semester}
        </p>
        <p>
          <strong>University:</strong> {student.university}
        </p>
      </div>
    </section>
  );
}
