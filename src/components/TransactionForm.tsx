import { useState } from 'react';
import type { Transaction, TransactionType } from '../types';
import { getTodayISO } from '../utils';

interface TransactionFormProps {
  initial?: Partial<Transaction>;
  onSubmit: (data: Omit<Transaction, 'id'>) => void;
  onCancel: () => void;
  customers: { id: string; name: string }[];
}

export function TransactionForm({ initial, onSubmit, onCancel, customers }: TransactionFormProps) {
  const [type, setType] = useState<TransactionType>(initial?.type ?? 'BUY');
  const [weight, setWeight] = useState(initial?.weight?.toString() ?? '');
  const [pricePerGram, setPricePerGram] = useState(initial?.pricePerGram?.toString() ?? '');
  const [date, setDate] = useState(initial?.date ?? getTodayISO());
  const [customerId, setCustomerId] = useState(initial?.customerId ?? '');
  const [note, setNote] = useState(initial?.note ?? '');
  const [error, setError] = useState('');

  const totalValue = parseFloat(weight || '0') * parseFloat(pricePerGram || '0');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const w = parseFloat(weight);
    const p = parseFloat(pricePerGram);
    if (!w || w <= 0) { setError('Weight must be greater than 0'); return; }
    if (!p || p <= 0) { setError('Price per gram must be greater than 0'); return; }
    if (!date) { setError('Date is required'); return; }
    setError('');
    onSubmit({ type, weight: w, pricePerGram: p, totalValue: w * p, date, customerId: customerId || undefined, note: note || undefined });
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form__toggle-group">
        <button type="button" className={`form__toggle ${type === 'BUY' ? 'form__toggle--buy-active' : ''}`} onClick={() => setType('BUY')}>
          Buy
        </button>
        <button type="button" className={`form__toggle ${type === 'SELL' ? 'form__toggle--sell-active' : ''}`} onClick={() => setType('SELL')}>
          Sell
        </button>
      </div>

      <div className="form__group">
        <label className="form__label">Weight (grams)</label>
        <input className="form__input" type="number" min="0.01" step="0.01" placeholder="e.g. 10.5" value={weight} onChange={e => setWeight(e.target.value)} required />
      </div>

      <div className="form__group">
        <label className="form__label">Price per gram (USD)</label>
        <input className="form__input" type="number" min="0.01" step="0.01" placeholder="e.g. 65.00" value={pricePerGram} onChange={e => setPricePerGram(e.target.value)} required />
      </div>

      {totalValue > 0 && (
        <div className="form__total">
          Total: <strong>${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
        </div>
      )}

      <div className="form__group">
        <label className="form__label">Date</label>
        <input className="form__input" type="date" value={date} onChange={e => setDate(e.target.value)} required />
      </div>

      <div className="form__group">
        <label className="form__label">Customer (optional)</label>
        <select className="form__input form__select" value={customerId} onChange={e => setCustomerId(e.target.value)}>
          <option value="">— no customer —</option>
          {customers.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      <div className="form__group">
        <label className="form__label">Note (optional)</label>
        <input className="form__input" type="text" placeholder="e.g. 18k ring set" value={note} onChange={e => setNote(e.target.value)} />
      </div>

      {error && <p className="form__error">{error}</p>}

      <div className="form__actions">
        <button type="button" className="btn btn--ghost" onClick={onCancel}>Cancel</button>
        <button type="submit" className={`btn btn--${type === 'BUY' ? 'buy' : 'sell'}`}>
          {initial?.id ? 'Save Changes' : type === 'BUY' ? 'Record Buy' : 'Record Sell'}
        </button>
      </div>
    </form>
  );
}
