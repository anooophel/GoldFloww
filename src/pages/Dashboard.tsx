import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scale, TrendingUp, TrendingDown, Users, ArrowLeftRight, Plus, Coins } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatCard } from '../components/StatCard';
import { Badge } from '../components/Badge';
import { computeStats, formatCurrency, formatWeight, formatDateShort } from '../utils';

export function Dashboard() {
  const { state } = useApp();
  const navigate = useNavigate();

  const stats = useMemo(() => {
    const s = computeStats(state.transactions);
    return { ...s, totalCustomers: state.customers.length };
  }, [state.transactions, state.customers]);

  const recent = useMemo(() => state.transactions.slice(0, 5), [state.transactions]);
  const profitPositive = stats.totalProfit >= 0;

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="page-header__eyebrow">Dashboard</p>
          <h1 className="page-header__title">{state.shopName}</h1>
        </div>
        <div className="page-header__logo">
          <Coins size={22} strokeWidth={1.6} />
        </div>
      </header>

      <section className="dashboard__stats">
        <StatCard
          label="Gold Inventory"
          value={formatWeight(stats.totalInventory)}
          sub={`Bought ${formatWeight(stats.totalBought)} · Sold ${formatWeight(stats.totalSold)}`}
          icon={Scale}
          accent="gold"
        />
        <StatCard
          label="Net P&L"
          value={formatCurrency(stats.totalProfit, state.currency)}
          sub={profitPositive ? 'Profitable' : 'In deficit'}
          icon={profitPositive ? TrendingUp : TrendingDown}
          accent={profitPositive ? 'green' : 'red'}
          trend={profitPositive ? 'up' : 'down'}
        />
        <StatCard
          label="Customers"
          value={stats.totalCustomers.toString()}
          sub="registered"
          icon={Users}
          accent="blue"
        />
        <StatCard
          label="Transactions"
          value={stats.totalTransactions.toString()}
          sub="all time"
          icon={ArrowLeftRight}
          accent="gold"
        />
      </section>

      <section className="section">
        <div className="section__header">
          <h2 className="section__title">Recent Transactions</h2>
          <button className="section__action" onClick={() => navigate('/transactions')}>
            View all
          </button>
        </div>

        {recent.length === 0 ? (
          <div className="card card--empty">
            <p className="muted">No transactions yet.</p>
            <button className="btn btn--gold btn--sm" onClick={() => navigate('/transactions')}>
              <Plus size={14} /> Add first
            </button>
          </div>
        ) : (
          <div className="list">
            {recent.map(tx => (
              <div key={tx.id} className="list-item">
                <div className="list-item__left">
                  <Badge label={tx.type} variant={tx.type === 'BUY' ? 'buy' : 'sell'} />
                  <div>
                    <div className="list-item__primary">{tx.weight}g @ ${tx.pricePerGram}/g</div>
                    <div className="list-item__secondary">{formatDateShort(tx.date)}{tx.note ? ` · ${tx.note}` : ''}</div>
                  </div>
                </div>
                <div className={`list-item__amount ${tx.type === 'SELL' ? 'list-item__amount--pos' : 'list-item__amount--neg'}`}>
                  {tx.type === 'SELL' ? '+' : '−'}{formatCurrency(tx.totalValue, state.currency)}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="fab-container">
        <button className="fab" onClick={() => navigate('/transactions')} aria-label="Add transaction">
          <Plus size={24} />
        </button>
      </div>
    </div>
  );
}
