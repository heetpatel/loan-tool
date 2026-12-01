'use client';
import { openSearch } from './Header';

export default function SearchButton() {
  return (
    <button className="fs" onClick={openSearch} style={{ marginTop: 12, background: 'var(--card)', color: 'var(--mut)', border: '1px solid var(--line)' }}>
      <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
      Search banks, loans, EMI…
    </button>
  );
}
