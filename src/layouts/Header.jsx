import { useAppContext } from '../context';

export function Header() {
  const { setMobileSidebarOpen } = useAppContext();

  return (
    <header className="app-header">
      <div className="header-left">
        <button
          type="button"
          className="btn btn-secondary mobile-only"
          aria-label="Open navigation menu"
          onClick={() => setMobileSidebarOpen(true)}
        >
          ☰
        </button>
        <span className="page-subtitle">Header</span>
      </div>
    </header>
  );
}
