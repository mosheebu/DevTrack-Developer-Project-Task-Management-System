import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, CheckSquare, LogOut, Code2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
export default function Layout() {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  const leave = () => { logout(); navigate('/login'); };
  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon"><Code2 size={21}/></span> devtrack</div>
      <p className="nav-label">WORKSPACE</p>
      <nav>
        <NavLink to="/" end><LayoutDashboard size={18}/> Overview</NavLink>
        <NavLink to="/projects"><FolderKanban size={18}/> Projects</NavLink>
        <NavLink to="/tasks"><CheckSquare size={18}/> Tasks</NavLink>
      </nav>
      <div className="side-bottom"><div className="avatar">{user?.name?.[0]?.toUpperCase()}</div><div className="profile"><b>{user?.name}</b><small>{user?.email}</small></div><button className="icon-btn" title="Sign out" onClick={leave}><LogOut size={17}/></button></div>
    </aside>
    <main className="main"><header className="topbar"><span>Workspace / <b>Personal</b></span><span className="online-dot">● &nbsp;Workspace active</span></header><div className="page"><Outlet/></div></main>
  </div>;
}
