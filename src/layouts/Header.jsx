import { useAppContext } from '../context';

export function Header() {
  const { student } = useAppContext();

  return (
    <header className="app-header">
      <div>
        <strong>{student.semester}</strong>
      </div>
      <div>
        <span>{student.name}</span>
      </div>
    </header>
  );
}
