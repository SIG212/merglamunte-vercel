'use client';

import { useState, useTransition, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { adminLogin } from '@/lib/admin-actions';

export default function AdminLoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const res = await adminLogin(password);
      if (res.ok) {
        // Doar push: un router.refresh() imediat după push rescrie/anulează
        // navigarea în curs (am verificat — cu amândouă, clientul re-cerea
        // pagina /login veche în loc să navigheze spre /admin/drumuri-acces),
        // așa că utilizatorul rămânea blocat pe ecranul de login după o
        // parolă corectă.
        router.push('/admin/drumuri-acces');
      } else {
        setError(res.error ?? 'Eroare la autentificare.');
      }
    });
  }

  return (
    <div style={{ maxWidth: 360, margin: '96px auto', padding: 24 }}>
      <h1 style={{ fontSize: 20, fontWeight: 800, marginBottom: 16, color: 'var(--alpine-slate)' }}>
        Admin — Drumuri acces
      </h1>
      <form onSubmit={handleSubmit}>
        <input
          type="password"
          placeholder="Parolă"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="verif-date"
          style={{ width: '100%', marginBottom: 12 }}
          autoFocus
        />
        {error && (
          <p className="comment-empty" style={{ marginBottom: 12 }}>
            {error}
          </p>
        )}
        <button type="submit" className="eng-btn" disabled={pending || !password}>
          {pending ? 'Se verifică…' : 'Intră'}
        </button>
      </form>
    </div>
  );
}
