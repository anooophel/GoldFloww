import { useState } from 'react';
import { Store, DollarSign, Info, ChevronRight, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Settings() {
  const { state, updateSettings } = useApp();
  const [shopName, setShopName] = useState(state.shopName);
  const [currency, setCurrency] = useState(state.currency);
  const [saved, setSaved] = useState(false);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    updateSettings({ shopName: shopName.trim() || 'My Gold Shop', currency });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="page-header__eyebrow">Preferences</p>
          <h1 className="page-header__title">Settings</h1>
        </div>
      </header>

      <form className="settings-form" onSubmit={handleSave}>
        <div className="settings-section">
          <div className="settings-section__label">Shop Identity</div>
          <div className="settings-card">
            <div className="settings-row">
              <div className="settings-row__icon"><Store size={16} /></div>
              <div className="settings-row__content">
                <label className="settings-row__label">Shop Name</label>
                <input
                  className="settings-row__input"
                  value={shopName}
                  onChange={e => setShopName(e.target.value)}
                  placeholder="My Gold Shop"
                />
              </div>
            </div>
            <div className="settings-divider" />
            <div className="settings-row">
              <div className="settings-row__icon"><DollarSign size={16} /></div>
              <div className="settings-row__content">
                <label className="settings-row__label">Display Currency</label>
                <select className="settings-row__input settings-row__select" value={currency} onChange={e => setCurrency(e.target.value)}>
                  <option value="USD">USD — US Dollar</option>
                  <option value="EUR">EUR — Euro</option>
                  <option value="GBP">GBP — British Pound</option>
                  <option value="AED">AED — UAE Dirham</option>
                  <option value="IRR">IRR — Iranian Rial</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <button type="submit" className={`btn btn--gold btn--full ${saved ? 'btn--saved' : ''}`}>
          {saved ? <><CheckCircle size={16} /> Saved!</> : 'Save Settings'}
        </button>
      </form>

      <div className="settings-section">
        <div className="settings-section__label">About</div>
        <div className="settings-card">
          <div className="settings-row settings-row--static">
            <div className="settings-row__icon"><Info size={16} /></div>
            <div className="settings-row__content">
              <div className="settings-row__label">GoldFlow</div>
              <div className="settings-row__sub">Version 1.0.0 · Professional gold shop management</div>
            </div>
            <ChevronRight size={16} className="settings-row__chevron" />
          </div>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section__label">Data</div>
        <div className="settings-card">
          <div className="settings-row settings-row--static">
            <div className="settings-row__content">
              <div className="settings-row__label">Local Storage</div>
              <div className="settings-row__sub">All data is stored securely in your browser's local storage. No server involved.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
