import { useEffect, useState } from 'react';
import { CheckCircle2, CircleDashed, Clock3, Plus, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../api';
export default function Dashboard() {
 const [tasks,setTasks]=useState([]),[projects,setProjects]=useState([]),[error,setError]=useState('');
 const load=()=>Promise.all([api.get('/tasks'),api.get('/projects')]).then(([t,p])=>{setTasks(t.data);setProjects(p.data);}).catch(()=>setError('Could not load your workspace. Check that the API and database are running.'));
 useEffect(()=>{load();},[]);
 const counts={total:tasks.length,pending:tasks.filter(t=>t.status==='Pending').length,progress:tasks.filter(t=>t.status==='In Progress').length,done:tasks.filter(t=>t.status==='Completed').length};
 return <><div className="page-heading"><div><p className="eyebrow">YOUR WORKSPACE</p><h1>Good work starts here.</h1><p className="muted">A clear view of your projects and priorities.</p></div><Link className="btn primary" to="/tasks"><Plus size={17}/> New task</Link></div>
 {error&&<p className="error notice">{error}</p>}
 <div className="stats-grid"><Stat icon={<CircleDashed/>} label="Total tasks" value={counts.total} tone="blue"/><Stat icon={<Clock3/>} label="In progress" value={counts.progress} tone="purple"/><Stat icon={<CheckCircle2/>} label="Completed" value={counts.done} tone="green"/></div>
 <div className="content-grid"><section className="panel"><div className="panel-head"><div><h2>Recent tasks</h2><p className="muted">Your latest activity</p></div><Link to="/tasks" className="text-link">View all <ArrowUpRight size={15}/></Link></div>
 {tasks.length===0?<Empty text="No tasks yet. Create your first task to get started."/>:<div className="task-list">{tasks.slice(0,6).map(t=><div className="task-row" key={t._id}><span className={`status-dot ${t.status==='Completed'?'done':t.status==='In Progress'?'progress':''}`}/><div className="task-info"><b>{t.title}</b><small>{t.project?.name||'Personal task'}</small></div><Status status={t.status}/></div>)}</div>}</section>
 <section className="panel"><div className="panel-head"><div><h2>Projects</h2><p className="muted">Your active spaces</p></div><Link to="/projects" className="text-link">Manage <ArrowUpRight size={15}/></Link></div>
 {projects.length===0?<Empty text="Your projects will appear here."/>:<div className="project-list">{projects.slice(0,5).map(p=><div className="project-row" key={p._id}><span className="project-mark">{p.name[0]?.toUpperCase()}</span><div><b>{p.name}</b><small>{p.description||'Project workspace'}</small></div></div>)}</div>}</section></div></>;
}
function Stat({icon,label,value,tone}){return <div className="stat-card"><span className={`stat-icon ${tone}`}>{icon}</span><div><p>{label}</p><strong>{value}</strong></div></div>}
export function Status({status}){return <span className={`status status-${status.toLowerCase().replace(' ','-')}`}>{status}</span>}
function Empty({text}){return <div className="empty-state">{text}</div>}
