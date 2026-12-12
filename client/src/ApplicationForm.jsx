import { useState } from 'react';

export const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];
const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD

export default function ApplicationForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(() => ({
    company: initial?.company ?? '',
    role: initial?.role ?? '',
    status: initial?.status ?? 'Applied',
    appliedOn: initial?.appliedOn?.slice(0, 10) ?? today(),
    notes: initial?.notes ?? '',
  }));
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    const saved = await onSave(form);
    setSaving(false);
    if (saved && !initial) setForm({ ...form, company: '', role: '', notes: '' });
  }

  return (
    <form onSubmit={submit} className="card">
      <h2>{initial ? 'Edit application' : 'Add application'}</h2>
      <label>Company<input name="company" value={form.company} onChange={change} required maxLength={100} /></label>
      <label>Role<input name="role" value={form.role} onChange={change} required maxLength={100} /></label>
      <label>Status
        <select name="status" value={form.status} onChange={change}>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label>Applied on<input type="date" name="appliedOn" value={form.appliedOn} onChange={change} required /></label>
      <label>Notes<textarea name="notes" value={form.notes} onChange={change} maxLength={500} /></label>
      <button disabled={saving}>{saving ? 'Saving…' : 'Save application'}</button>
      {initial && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
