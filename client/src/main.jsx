import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
function App() {
  const [tasks, setTasks] = useState([]); const [title, setTitle] = useState(''); const [subject, setSubject] = useState(''); const [filter, setFilter] = useState('all');
  const demoTasks = [{ _id: 'demo-1', title: 'Revise JavaScript fundamentals', subject: 'Web Development', done: true }, { _id: 'demo-2', title: 'Build Express API routes', subject: 'FSD Training', done: false }];
  const load = () => fetch(`${API}/tasks`).then(r => r.json()).then(setTasks).catch(() => setTasks(demoTasks));
  useEffect(load, []);
  const add = async e => { e.preventDefault(); if (!title.trim()) return; const r = await fetch(`${API}/tasks`, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ title, subject }) }); const task = await r.json(); setTasks([task, ...tasks]); setTitle(''); setSubject(''); };
  const toggle = async t => { const r = await fetch(`${API}/tasks/${t._id}`, {method:'PATCH', headers:{'Content-Type':'application/json'}, body:JSON.stringify({done:!t.done})}); const updated = await r.json(); setTasks(tasks.map(x => x._id === t._id ? updated : x)); };
  const remove = async id => { await fetch(`${API}/tasks/${id}`, {method:'DELETE'}); setTasks(tasks.filter(t => t._id !== id)); };
  const shown = tasks.filter(t => filter === 'all' || (filter === 'done' ? t.done : !t.done));
  return <main><header><div><p className="eyebrow">SEMESTER 3 • FSD TRAINING</p><h1>StudyTrack</h1><p className="sub">A calm place to keep your learning moving.</p></div><div className="stat"><strong>{tasks.filter(t=>t.done).length}</strong><span>completed</span></div></header><section className="grid"><div className="panel"><h2>Add a study task</h2><form onSubmit={add}><input placeholder="What do you want to learn?" value={title} onChange={e=>setTitle(e.target.value)}/><input placeholder="Subject (optional)" value={subject} onChange={e=>setSubject(e.target.value)}/><button>Add task</button></form><div className="filters">{['all','open','done'].map(x=><button className={filter===x?'active':''} onClick={()=>setFilter(x)} key={x}>{x}</button>)}</div></div><div className="panel list"><div className="list-head"><h2>Your plan</h2><span>{shown.length} tasks</span></div>{shown.length===0?<div className="empty">No tasks here yet. Add one above.</div>:shown.map(t=><article className={t.done?'task done':'task'} key={t._id}><button className="check" onClick={()=>toggle(t)}>{t.done?'✓':''}</button><div><h3>{t.title}</h3><p>{t.subject}</p></div><button className="delete" onClick={()=>remove(t._id)}>×</button></article>)}</div></section><footer>Built with React, Express, Node.js and MongoDB-ready models.</footer></main>;
}
createRoot(document.getElementById('root')).render(<App />);
