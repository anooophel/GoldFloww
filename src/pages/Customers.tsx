import { useState, useMemo } from 'react';
import { Plus, Trash2, Pencil, Search, Users, Phone, Mail } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Modal } from '../components/Modal';
import { CustomerForm } from '../components/CustomerForm';
import { EmptyState } from '../components/EmptyState';
import { formatDate } from '../utils';
import type { Customer } from '../types';

export function Customers() {
  const { state, addCustomer, updateCustomer, deleteCustomer } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Customer | null>(null);
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (!search) return state.customers;
    const q = search.toLowerCase();
    return state.customers.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.phone.includes(q) ||
      c.email?.toLowerCase().includes(q)
    );
  }, [state.customers, search]);

  function openAdd() { setEditTarget(null); setModalOpen(true); }
  function openEdit(c: Customer) { setEditTarget(c); setModalOpen(true); }
  function closeModal() { setModalOpen(false); setEditTarget(null); }

  function handleSubmit(data: Omit<Customer, 'id' | 'createdAt' | 'totalTransactions'>) {
    if (editTarget) {
      updateCustomer(editTarget.id, data);
    } else {
      addCustomer(data);
    }
    closeModal();
  }

  function doDelete() {
    if (deleteId) deleteCustomer(deleteId);
    setDeleteId(null);
  }

  function getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="page-header__eyebrow">Contacts</p>
          <h1 className="page-header__title">Customers</h1>
        </div>
        <button className="btn btn--gold btn--icon" onClick={openAdd} aria-label="Add customer">
          <Plus size={20} />
        </button>
      </header>

      <div className="search-bar">
        <Search size={16} className="search-bar__icon" />
        <input
          className="search-bar__input"
          placeholder="Search by name, phone…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="count-badge">{state.customers.length} customer{state.customers.length !== 1 ? 's' : ''}</div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No customers"
          description={search ? 'No results match your search.' : 'Add your first customer to start tracking relationships.'}
          action={!search ? <button className="btn btn--gold btn--sm" onClick={openAdd}><Plus size={14} /> Add Customer</button> : undefined}
        />
      ) : (
        <div className="list">
          {filtered.map(c => (
            <div key={c.id} className="list-item list-item--card customer-card">
              <div className="customer-card__avatar">{getInitials(c.name)}</div>
              <div className="customer-card__info">
                <div className="list-item__primary">{c.name}</div>
                <div className="customer-card__meta">
                  <span className="customer-card__meta-item"><Phone size={11} /> {c.phone}</span>
                  {c.email && <span className="customer-card__meta-item"><Mail size={11} /> {c.email}</span>}
                </div>
                <div className="list-item__secondary">Since {formatDate(c.createdAt)}</div>
              </div>
              <div className="list-item__actions">
                <button className="icon-btn" onClick={() => openEdit(c)} aria-label="Edit"><Pencil size={14} /></button>
                <button className="icon-btn icon-btn--danger" onClick={() => setDeleteId(c.id)} aria-label="Delete"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal title={editTarget ? 'Edit Customer' : 'New Customer'} open={modalOpen} onClose={closeModal}>
        <CustomerForm initial={editTarget ?? undefined} onSubmit={handleSubmit} onCancel={closeModal} />
      </Modal>

      <Modal title="Remove Customer" open={deleteId !== null} onClose={() => setDeleteId(null)}>
        <p className="muted" style={{ marginBottom: '1.5rem' }}>This customer will be permanently removed.</p>
        <div className="form__actions">
          <button className="btn btn--ghost" onClick={() => setDeleteId(null)}>Cancel</button>
          <button className="btn btn--danger" onClick={doDelete}>Remove</button>
        </div>
      </Modal>
    </div>
  );
}
