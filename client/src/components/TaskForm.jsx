import { useEffect, useState } from 'react';
export default function TaskForm({ initial, projects, onSave, onCancel }) {
  const [form, setForm] = useState({ title: '', description: '', status: 'Pending', project: '', dueDate: '' });
  const [error, setError] = useState('');
  useEffect(() => { if (initial) setForm({ title: initial.title || '', description: initial.description || '', status: initial.status || 'Pending', project: initial.project?._id || initial.project || '', dueDate: initial.dueDate ? initial.dueDate.slice(0,10) : '' }); }, [initial]);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => { e.preventDefault(); setError(''); if (!form.title.trim()) return setError('Please enter a task title.'); try { await onSave({ ...form, project: form.project || null, dueDate: form.dueDate || null }); } catch (err) { setError(err.response?.data?.message || 'Could not save task.'); } };
  return <form className="form-stack" onSubmit={submit}>
    <label>Task title<input name="title" value={form.title} onChange={change} maxLength="140" placeholder="e.g. Build authentication flow" required/></label>
    <label>Description<textarea name="description" value={form.description} onChange={change} rows="3" placeholder="Add a few details..."/></label>
    <div className="form-grid"><label>Status<select name="status" value={form.status} onChange={change}><option>Pending</option><option>In Progress</option><option>Completed</option></select></label><label>Due date<input type="date" name="dueDate" value={form.dueDate} onChange={change}/></label></div>
    <label>Project<select name="project" value={form.project} onChange={change}><option value="">No project</option>{projects.map(p=><option key={p._id} value={p._id}>{p.name}</option>)}</select></label>
    {error && <p className="error">{error}</p>}<div className="form-actions"><button type="button" className="btn secondary" onClick={onCancel}>Cancel</button><button className="btn primary">{initial ? 'Save changes' : 'Create task'}</button></div>
  </form>;
}
