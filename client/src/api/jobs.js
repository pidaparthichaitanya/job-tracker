const API = 'http://localhost:5000/api/jobs';

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (res.status === 204) return null;
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const getJobs = (status) =>
  request(status ? `${API}?status=${status}` : API);

export const createJob = (job) =>
  request(API, { method: 'POST', body: JSON.stringify(job) });

export const updateJob = (id, job) =>
  request(`${API}/${id}`, { method: 'PUT', body: JSON.stringify(job) });

export const deleteJob = (id) =>
  request(`${API}/${id}`, { method: 'DELETE' });