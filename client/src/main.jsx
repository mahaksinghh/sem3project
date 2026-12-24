import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const STORAGE_KEY = 'studytrack-tasks-v2';
const starter = [
  { _id: 'demo-1', title: 'Revise JavaScript fundamentals', subject: 'Web Development', done: true },
  { _id: 'demo-2', title: 'Build Express API routes', subject: 'FSD Training', done: false },
  { _id: 'demo-3', title: 'Practice MongoDB queries', subject: 'Database', done: false }
];

function App() {
  const [tasks, setTasks] = useState([]); const [title, setTitle] = useState(''); const [subject, setSubject] = useState(''); const [filter, setFilter] = useState('all'); const [search, setSearch] = useState(''); const [notice, setNotice] = useState('');
  useEffect(() => { const saved = localStorage.getItem(STORAGE_KEY); const initial = saved ? JSON.parse(saved) : starter; setTasks(initial); if (!saved) localStorage.setItem(STORAGE_KEY, JSON.stringify(initial)); }, []);
  useEffect(() => { if (tasks.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }, [tasks]);
  const completed = tasks.filter(t => t.done).length; const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  const shown = useMemo(() => tasks.filter(t => { const okFilter = filter === 'all' || (filter === 'done' ? t.done : !t.done); const q = search.toLowerCase(); return okFilter && (!q || `${t.title} ${t.subject}`.toLowerCase().includes(q)); }), [tasks, filter, search]);
  const add = e => { e.preventDefault(); if (!title.trim()) return setNotice('Please enter a task first.'); const task = { _id: crypto.randomUUID(), title: title.trim(), subject: subject.trim() || 'General', done: false }; setTasks(current => [task, ...current]); setTitle(''); setSubject(''); setNotice('Task added ✓'); };
  const toggle = id => setTasks(current => current.map(t => t._id === id ? { ...t, done: !t.done } : t));
  const remove = id => setTasks(current => current.filter(t => t._id !== id));
  const reset = () => { setTasks(starter); setFilter('all'); setSearch(''); setNotice('Demo plan restored ✓'); };
  return <main><header className="hero"><div><p className="eyebrow">SEMESTER 3 · FSD TRAINING</p><h1>Make progress feel easy.</h1><p className="sub">Your simple, focused space for learning one task at a time.</p></div><div className="progress-card"><div className="ring"><strong>{progress}%</strong></div><span>learning<br/>progress</span></div></header><section className="summary"><div><span>Open tasks</span><strong>{tasks.length - completed}</strong></div><div><span>Completed</span><strong>{completed}</strong></div><div><span>Total plan</span><strong>{tasks.length}</strong></div></section><section className="layout"><aside className="panel add-panel"><div className="icon">✦</div><h2>Add a task</h2><p className="muted">Small steps turn into big skills.</p><form onSubmit={add}><label>Task<input aria-label="Task title" placeholder="e.g. Learn React hooks" value={title} onChange={e => setTitle(e.target.value)} /></label><label>Subject<input aria-label="Subject" placeholder="e.g. Frontend" value={subject} onChange={e => setSubject(e.target.value)} /></label><button className="primary">Add to my plan <span>＋</span></button></form>{notice && <p className="notice">{notice}</p>}</aside><section className="panel plan"><div className="plan-top"><div><p className="eyebrow">YOUR WORKSPACE</p><h2>Today’s plan</h2></div><span className="count">{shown.length} shown</span></div><div className="toolbar"><div className="search">⌕<input aria-label="Search tasks" placeholder="Search tasks..." value={search} onChange={e => setSearch(e.target.value)} /></div><div className="filters">{['all', 'open', 'done'].map(x => <button className={filter === x ? 'active' : ''} onClick={() => setFilter(x)} key={x}>{x}</button>)}</div></div>{shown.length === 0 ? <div className="empty"><div>☁</div><h3>No tasks found</h3><p>Try another search or add a new task.</p></div> : <div className="tasks">{shown.map(t => <article className={`task ${t.done ? 'done' : ''}`} key={t._id}><button className="check" aria-label={`Mark ${t.title} ${t.done ? 'open' : 'complete'}`} onClick={() => toggle(t._id)}>{t.done ? '✓' : ''}</button><div className="task-copy"><h3>{t.title}</h3><p>{t.subject}</p></div><button className="delete" aria-label={`Delete ${t.title}`} onClick={() => remove(t._id)}>×</button></article>)}</div>}</section></section><footer><span>StudyTrack</span> · Built for FSD training with React, Express, Node.js & MongoDB.</footer></main>;
}
createRoot(document.getElementById('root')).render(<App />);
