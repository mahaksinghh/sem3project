const base = process.env.API_URL || 'http://localhost:5000/api';
const response = await fetch(`${base}/health`);
if (!response.ok) throw new Error(`Health check failed: ${response.status}`);
const body = await response.json();
console.log('API health check passed:', body);
