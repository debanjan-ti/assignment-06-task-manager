import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useTasks } from '../context/TaskContext.jsx';

function AppLayout() {
  const { tasks, hasAccess, setHasAccess } = useTasks();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const menuBtnRef = useRef(null);

  const totalCount = tasks.length;
  const closedCount = tasks.filter((t) => t.status === 'Closed').length;

  const closeSidebar = () => setSidebarOpen(false);

  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSidebarOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [sidebarOpen]);

  const handleToggleAccess = () => {
    const next = !hasAccess;
    setHasAccess(next);
    closeSidebar();
    if (!next) {
      navigate('/access', {
        replace: true,
        state: { from: `${location.pathname}${location.search}` },
      });
    } else if (location.pathname === '/access') {
      navigate('/tasks/add', { replace: true });
    }
  };

  return (
    <div className="workspace">
      {sidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      <aside
        id="workspace-sidebar"
        className={sidebarOpen ? 'sidebar open' : 'sidebar'}
      >
        <div className="sidebar-brand">
          <div className="brand-badge" aria-hidden="true">TF</div>
          <div>
            <p className="brand-name">TaskFlow</p>
            <p className="brand-meta">Workspace</p>
          </div>
          <button
            type="button"
            className="sidebar-close"
            aria-label="Close navigation menu"
            onClick={closeSidebar}
          >
            &times;
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <p className="nav-section-label">Menu</p>
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
            onClick={closeSidebar}
          >
            <span>Dashboard</span>
          </NavLink>
          <NavLink
            to="/tasks"
            end
            className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
            onClick={closeSidebar}
          >
            <span>All Tasks</span>
            <span className="nav-count">{totalCount}</span>
          </NavLink>
          <NavLink
            to="/tasks/add"
            className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
            onClick={closeSidebar}
          >
            <span>Add Task</span>
            {!hasAccess && <span className="lock-tag">Locked</span>}
          </NavLink>
          <NavLink
            to="/tasks/completed"
            className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
            onClick={closeSidebar}
          >
            <span>Completed Tasks</span>
            <span className="nav-count">{closedCount}</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div className="access-card">
            <div className="access-status">
              <span
                className={hasAccess ? 'status-dot online' : 'status-dot locked'}
                aria-hidden="true"
              />
              <span>{hasAccess ? 'Demo Access: Unlocked' : 'Demo Access: Locked'}</span>
            </div>
            <p>
              Controls the basic protected route on <strong>Add Task</strong>.
            </p>
            <button
              type="button"
              className="btn btn-sm btn-secondary btn-full"
              onClick={handleToggleAccess}
            >
              {hasAccess ? 'Lock Route' : 'Unlock Access'}
            </button>
          </div>
        </div>
      </aside>

      <div className="workspace-main">
        <header className="topbar">
          <button
            ref={menuBtnRef}
            type="button"
            className="menu-btn"
            aria-expanded={sidebarOpen}
            aria-controls="workspace-sidebar"
            aria-label="Open navigation menu"
            onClick={() => setSidebarOpen(true)}
          >
            &#9776;
          </button>
          <p className="topbar-note">
            Task Manager &middot; React Router Nested &amp; Dynamic Routes
          </p>
        </header>

        <main className="page-container">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AppLayout;
