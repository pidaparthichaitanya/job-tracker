import { useEffect, useState } from 'react';
import { getJobs, createJob, updateJob, deleteJob } from './api/jobs';
import './App.css';

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];
const emptyForm = { company: '', role: '', status: 'Applied', link: '', notes: '' };

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [filter, setFilter] = useState('');
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadJobs = async () => {
    try {
      setLoading(true);
      setJobs(await getJobs(filter));
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadJobs(); }, [filter]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createJob(form);
      setForm(emptyForm);
      loadJobs();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleStatus = async (job, status) => {
    try {
      await updateJob(job._id, { status });
      loadJobs();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this application?')) return;
    try {
      await deleteJob(id);
      loadJobs();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container">
      <h1>Job Application Tracker</h1>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} className="form">
        <input name="company" placeholder="Company *" value={form.company} onChange={handleChange} required />
        <input name="role" placeholder="Role *" value={form.role} onChange={handleChange} required />
        <select name="status" value={form.status} onChange={handleChange}>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <input name="link" placeholder="Job link (optional)" value={form.link} onChange={handleChange} />
        <input name="notes" placeholder="Notes (optional)" value={form.notes} onChange={handleChange} />
        <button type="submit">Add application</button>
      </form>

      <div className="filter">
        <label>Filter by status: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      {loading ? <p>Loading...</p> : jobs.length === 0 ? <p>No applications yet.</p> : (
        <table>
          <thead>
            <tr><th>Company</th><th>Role</th><th>Status</th><th>Applied</th><th></th></tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job._id}>
                <td>{job.company}</td>
                <td>{job.role}</td>
                <td>
                  <select value={job.status} onChange={(e) => handleStatus(job, e.target.value)}>
                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </td>
                <td>{new Date(job.appliedDate).toLocaleDateString()}</td>
                <td><button onClick={() => handleDelete(job._id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}