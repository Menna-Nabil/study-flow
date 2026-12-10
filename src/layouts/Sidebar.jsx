
import { useAppContext } from '../context';




export function Sidebar() {
  const { student, mobileSidebarOpen, setMobileSidebarOpen } = useAppContext();

  return (
    <aside className={`app-sidebar${mobileSidebarOpen ? ' open' : ''}`}>
      <div className="sidebar-top">
        
  
      </div>
    </aside>
  );
}
