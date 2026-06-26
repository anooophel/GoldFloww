import { useState, useMemo } from 'react';
import { Plus, Trash2, Pencil, Search, ArrowLeftRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Modal } from '../components/Modal';
import { TransactionForm } from '../components/TransactionForm';
import { Badge } from '../components/Badge';
import { EmptyState } from '../components/EmptyState';
import { formatCurrency, formatDate } from '../utils';
import type { Transaction } from '../types';

export function Transactions() {
  const { state, addTransaction, updateTransaction, deleteTransaction } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Transaction | null>(null);
  const [filter, setFilter] = useState<'ALL' | 'BUY' | 'SELL'>('ALL');
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return state.transactions.filter(tx => {
      if (filter !== 'ALL' && tx.type !== filter) return false;
      if (search) {
        const q = search.toLowerCase();
        return (
          tx.note?.toLowerCase().includes(q) ||
          tx.weight.toString().includes(q) ||
          tx.date.includes(q)
        );
      }
      return true;
    });
  }, [state.transactions, filter, search]);

  function openAdd() { setEditTarget(null); setModalOpen(true); }
  function openEdit(tx: Transaction) { setEditTarget(tx); setModalOpen(true); }
  function closeModal() { setModalOpen(false); setEditTarget(null); }

  function handleSubmit(data: Omit<Transaction, 'id'>) {
    if (editTarget) {
      updateTransaction(editTarget.id, data);
    } else {
      addTransaction(data);
    }
    closeModal();
  }

  function confirmDelete(id: string) { setDeleteId(id); }
  function doDelete() { if (deleteId) deleteTransaction(deleteId); setDeleteId(null); }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="page-header__eyebrow">Ledger</p>
          <h1 className="page-header__title">Transactions</h1>
        </div>
        <button className="btn btn--gold btn--icon" onClick={openAdd} aria-label="Add transaction">
          <Plus size={20} />
        </button>
      </header>

      <div className="search-bar">
        <Search size={16} className="search-bar__icon" />
        <input
          className="search-bar__input"
          placeholder="Search by note, weight, date…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="filter-tabs">
        {(['ALL', 'BUY', 'SELL'] as const).map(f => (
          <button
            key={f}
            className={`filter-tab ${filter === f ? 'filter-tab--active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={ArrowLeftRight}
          title="No transactions"
          description={search ? 'No results match your search.' : 'Start by recording your first buy or sell.'}
          action={!search ? <button className="btn btn--gold btn--sm" onClick={openAdd}><Plus size={14} /> Add Transaction</button> : undefined}
        />
      ) : (
        <div className="list">
          {filtered.map(tx => (
            <div key={tx.id} className="list-item list-item--card">
              <div className="list-item__left">
                <Badge label={tx.type} variant={tx.type === 'BUY' ? 'buy' : 'sell'} />
                <div>
                  <div className="list-item__primary">{tx.weight}g @ ${tx.pricePerGram}/g</div>
                  <div className="list-item__secondary">{formatDate(tx.date)}{tx.note ? ` · ${tx.note}` : ''}</div>
                </div>
              </div>
              <div className="list-item__right">
                <div className={`list-item__amount ${tx.type === 'SELL' ? 'list-item__amount--pos' : 'list-item__amount--neg'}`}>
                  {tx.type === 'SELL' ? '+' : '−'}{formatCurrency(tx.totalValue, state.currency)}
                </div>
                <div className="list-item__actions">
                  <button className="icon-btn" onClick={() => openEdit(tx)} aria-label="Edit">
                    <Pencil size={14} />
                  </button>
                  <button className="icon-btn icon-btn--danger" onClick={() => confirmDelete(tx.id)} aria-label="Delete">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal title={editTarget ? 'Edit Transaction' : 'New Transaction'} open={modalOpen} onClose={closeModal}>
        <TransactionForm
          initial={editTarget ?? undefined}
          onSubmit={handleSubmit}
          onCancel={closeModal}
          customers={state.customers}
        />
      </Modal>

      <Modal title="Delete Transaction" open={deleteId !== null} onClose={() => setDeleteId(null)}>
        <p className="muted" style={{ marginBottom: '1.5rem' }}>This transaction will be permanently removed. This cannot be undone.</p>
        <div className="form__actions">
          <button className="btn btn--ghost" onClick={() => setDeleteId(null)}>Cancel</button>
          <button className="btn btn--danger" onClick={doDelete}>Delete</button>
        </div>
      </Modal>
    </div>
  );
}
