import { useState } from 'react';
import type { Customer } from '../types';

interface CustomerFormProps {
  initial?: Partial<Customer>;
  onSubmit: (data: Omit<Customer, 'id' | 'createdAt' | 'totalTransactions'>) => void;
  onCancel: () => void;
}

export function CustomerForm({ initial, onSubmit, onCancel }: CustomerFormProps) {
  const [name, setName] = useState(initial?.name ?? '');
  const [phone, setPhone] = useState(initial?.phone ?? '');
  const [email, setEmail] = useState(initial?.email ?? '');
  const [error, setError] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) { setError('Name is required'); return; }
    if (!phone.trim()) { setError('Phone is required'); return; }
    setError('');
    onSubmit({ name: name.trim(), phone: phone.trim(), email: email.trim() || undefined });
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form__group">
        <label className="form__label">Full name</label>
        <input className="form__input" type="text" placeholder="e.g. Nadia Hosseini" value={name} onChange={e => setName(e.target.value)} required />
      </div>
      <div className="form__group">
        <label className="form__label">Phone</label>
        <input className="form__input" type="tel" placeholder="e.g. +98 912 000 0000" value={phone} onChange={e => setPhone(e.target.value)} required />
      </div>
      <div className="form__group">
        <label className="form__label">Email (optional)</label>
        <input className="form__input" type="email" placeholder="e.g. nadia@example.com" value={email} onChange={e => setEmail(e.target.value)} />
      </div>
      {error && <p className="form__error">{error}</p>}
      <div className="form__actions">
        <button type="button" className="btn btn--ghost" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn btn--gold">
          {initial?.id ? 'Save Changes' : 'Add Customer'}
        </button>
      </div>
    </form>
  );
}
