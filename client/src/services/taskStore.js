const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const KEY = 'studytrack-tasks-v2';

export async function loadTasks(fallback) {
  try {
    const response = await fetch(`${API}/tasks`);
    if (!response.ok) throw new Error('API unavailable');
    return await response.json();
  } catch {
    return JSON.parse(localStorage.getItem(KEY) || JSON.stringify(fallback));
  }
}

export function saveTasks(tasks) {
  localStorage.setItem(KEY, JSON.stringify(tasks));
}

export async function syncTask(path, method, body) {
  const response = await fetch(`${API}${path}`, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!response.ok) throw new Error('API request failed');
  return response.status === 204 ? null : response.json();
}
