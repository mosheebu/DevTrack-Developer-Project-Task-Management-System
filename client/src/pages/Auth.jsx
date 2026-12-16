import { useState } from 'react';
import { Navigate, useNavigate, Link, useLocation } from 'react-router-dom';
import { Code2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
export default function Auth({ mode }) {
  const { user, login } = useAuth(); const nav = useNavigate(); const loc = useLocation();
  const [form,setForm] = useState({name:'',email:'',password:''}); const [error,setError]=useState(''); const [busy,setBusy]=useState(false);
  if(user) return <Navigate to="/" replace/>;
  const update=e=>setForm({...form,[e.target.name]:e.target.value});
  const submit=async e=>{e.preventDefault();setBusy(true);setError('');try{await login(mode==='register'?'register':'login',form);nav(loc.state?.from || '/');}catch(err){setError(err.response?.data?.message||'Unable to continue. Please try again.');}finally{setBusy(false);}};
  return <div className="auth-wrap"><div className="auth-card"><div className="auth-brand"><span className="brand-icon"><Code2/></span> devtrack</div><h1>{mode==='register'?'Create your account':'Welcome back'}</h1><p className="muted">{mode==='register'?'Start organizing your development work.':'Sign in to continue to your workspace.'}</p>
    <form className="form-stack" onSubmit={submit}>{mode==='register'&&<label>Full name<input name="name" value={form.name} onChange={update} minLength="2" required placeholder="Your name"/></label>}<label>Email address<input type="email" name="email" value={form.email} onChange={update} required placeholder="you@example.com"/></label><label>Password<input type="password" name="password" value={form.password} onChange={update} minLength="8" required placeholder="At least 8 characters"/></label>{error&&<p className="error">{error}</p>}<button className="btn primary full" disabled={busy}>{busy?'Please wait...':mode==='register'?'Create account':'Sign in'}</button></form>
    <p className="auth-switch">{mode==='register'?'Already have an account?':'New to DevTrack?'} <Link to={mode==='register'?'/login':'/register'}>{mode==='register'?'Sign in':'Create an account'}</Link></p></div></div>;
}
