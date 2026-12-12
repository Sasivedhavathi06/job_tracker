import { useCallback, useEffect, useState } from 'react';
import * as api from './api.js';
import ApplicationForm, { STATUSES } from './ApplicationForm.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setItems(await api.list(status, search));
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [status, search]);

  useEffect(() => { load(); }, [load]);

  async function save(form) {
    try {
      if (editing) await api.update(editing._id, form);
      else await api.create(form);
      setEditing(null);
      await load();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function remove(item) {
    if (!window.confirm(`Delete the application for ${item.company}?`)) return;
    try {
      await api.remove(item._id);
      if (editing?._id === item._id) setEditing(null);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main>
      <h1>Job Application Tracker</h1>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="layout">
        <ApplicationForm key={editing?._id ?? 'new'} initial={editing} onSave={save} onCancel={() => setEditing(null)} />
        <section>
          <div className="filters">
            <input aria-label="Search" placeholder="Search company or role" value={search} onChange={(e) => setSearch(e.target.value)} />
            <select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All statuses</option>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          {loading && <p>Loading…</p>}
          {!loading && !error && items.length === 0 && <p>No applications found. Add one or change the filters.</p>}
          {items.map((item) => (
            <article key={item._id} className={`card ${item.status}`}>
              <h3>{item.role} at {item.company}</h3>
              <p>{item.status}, applied {new Date(item.appliedOn).toLocaleDateString()}</p>
              {item.notes && <p>{item.notes}</p>}
              <button onClick={() => setEditing(item)}>Edit</button>
              <button onClick={() => remove(item)}>Delete</button>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
