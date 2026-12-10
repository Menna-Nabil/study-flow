import { Link, useParams } from 'react-router-dom';
import { ROUTES } from '../utils';

export function CourseDetails() {
  const { courseId } = useParams();

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Course Details</h1>
          <p className="page-subtitle">Viewing course ID: {courseId}</p>
        </div>
        <Link to={ROUTES.COURSES} className="btn btn-secondary">
          Back to Courses
        </Link>
      </div>
      <div className="card">
        <p>Course syllabus, schedule, and linked tasks will appear here.</p>
      </div>
    </section>
  );
}
