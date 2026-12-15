import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`brand ${compact ? 'brand--compact' : ''}`}>
      <svg className="brand__mark" viewBox="0 0 48 48" aria-hidden="true">
        <rect width="48" height="48" rx="14" fill="currentColor" />
        <path d="M11 13.5c6-1.5 10.5 0 13 3 2.5-3 7-4.5 13-3v23c-6-1.5-10.5 0-13 3-2.5-3-7-4.5-13-3v-23Z" fill="none" stroke="white" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M24 16.5v23M34 8v6m-3-3h6" stroke="#f2c14e" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      {!compact && <div><strong>Rapor<span>Labs</span></strong><small>Rapor digital terpadu</small></div>}
    </div>
  );
}

export function PageHeader({ eyebrow, title, description, actions }: { eyebrow?: string; title: string; description: string; actions?: ReactNode }) {
  return (
    <div className="page-header">
      <div>
        {eyebrow && <span className="page-header__eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {actions && <div className="page-header__actions">{actions}</div>}
    </div>
  );
}

export function Avatar({ name, size = 'medium' }: { name: string; size?: 'small' | 'medium' | 'large' }) {
  const initials = name.split(' ').slice(0, 2).map((part) => part[0]).join('').toUpperCase();
  const palette = ['mint', 'blue', 'purple', 'orange', 'rose'];
  const tone = palette[name.length % palette.length];
  return <span className={`avatar avatar--${size} avatar--${tone}`} aria-hidden="true">{initials}</span>;
}

export function Modal({ open, onClose, title, description, children, footer, wide = false }: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className={`modal ${wide ? 'modal--wide' : ''}`} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <header className="modal__header">
          <div><h2 id="modal-title">{title}</h2>{description && <p>{description}</p>}</div>
          <button className="icon-button" onClick={onClose} aria-label="Tutup dialog"><X size={20} /></button>
        </header>
        <div className="modal__body">{children}</div>
        {footer && <footer className="modal__footer">{footer}</footer>}
      </section>
    </div>
  );
}

export function EmptyState({ icon, title, description }: { icon: ReactNode; title: string; description: string }) {
  return <div className="empty-state"><span>{icon}</span><h3>{title}</h3><p>{description}</p></div>;
}

export function Toast() {
  const { toast, dismissToast } = useApp();
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(dismissToast, 3500);
    return () => window.clearTimeout(timer);
  }, [toast, dismissToast]);
  if (!toast) return null;
  const Icon = toast.tone === 'success' ? CheckCircle2 : toast.tone === 'error' ? AlertCircle : Info;
  return (
    <div className={`toast toast--${toast.tone}`} role="status">
      <Icon size={20} />
      <span>{toast.message}</span>
      <button onClick={dismissToast} aria-label="Tutup notifikasi"><X size={16} /></button>
    </div>
  );
}

export function StudentMeta({ name, nisn }: { name: string; nisn: string }) {
  return <div className="student-meta"><Avatar name={name} /><div><strong>{name}</strong><span>NISN {nisn}</span></div></div>;
}
