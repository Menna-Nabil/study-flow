import { Link } from 'react-router-dom';
import { GlobalSearch, NotificationsPopover } from '../components/header';
import { useAppContext } from '../context';
import { ROUTES } from '../utils';

export function Header({ onQuickAdd }) {
  const { student, theme, toggleTheme, setMobileSidebarOpen } = useAppContext();

  return (
    <header className="app-header">
      
    </header>
  );
}
