'use client';

import { useState, useTransition } from 'react';
import type { Masiv } from '@/lib/types';
import { addPropunere } from '@/lib/actions';
import TurnstileWidget, { TURNSTILE_CONFIGURED } from '@/components/TurnstileWidget';

export default function PropunereModal({
  masive,
  onClose,
}: {
  masive: Masiv[];
  onClose: () => void;
}) {
  const [masivId, setMasivId] = useState<number | null>(null);
  const [numePropus, setNumePropus] = useState('');
  const [punctStart, setPunctStart] = useState('');
  const [punctFinal, setPunctFinal] = useState('');
  const [descriere, setDescriere] = useState('');
  const [contact, setContact] = useState('');
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [pending, startTransition] = useTransition();

  function handleSubmit() {
    if (!numePropus.trim()) {
      setError('Numele drumului este obligatoriu.');
      return;
    }
    if (TURNSTILE_CONFIGURED && !token) {
      setError('Confirmă verificarea anti-spam.');
      return;
    }
    setError('');
    startTransition(async () => {
      const res = await addPropunere({
        masivId,
        numePropus,
        punctStart,
        punctFinal,
        descriere,
        contact,
        turnstileToken: token,
      });
      if (res.ok) {
        setSent(true);
      } else {
        setError(res.error ?? 'A apărut o eroare.');
      }
    });
  }

  return (
    <div
      className="modal-overlay open"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-sheet">
        <div className="modal-head">
          <div className="modal-title">
            <span className="material-symbols-outlined">add_road</span>
            Propune un drum lipsă
          </div>
          <button type="button" className="modal-close" onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {sent ? (
          <p className="comment-empty">
            Mulțumim! Propunerea ta a fost trimisă spre analiză — dacă e aprobată, va apărea ca
            un drum nou în catalog.
          </p>
        ) : (
          <>
            <div className="verif-field">
              <label className="verif-label">Masiv</label>
              <div className="option-group">
                {masive.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`option-btn ${masivId === m.id ? 'active' : ''}`}
                    onClick={() => setMasivId(m.id)}
                  >
                    {m.nume}
                  </button>
                ))}
                <button
                  type="button"
                  className={`option-btn ${masivId === null ? 'active' : ''}`}
                  onClick={() => setMasivId(null)}
                >
                  Alt masiv
                </button>
              </div>
            </div>
            <div className="verif-field">
              <label className="verif-label">Numele drumului</label>
              <input
                type="text"
                className="verif-date"
                style={{ width: '100%' }}
                placeholder="Ex. Valea Sâmbetei — Cabana Podragu"
                value={numePropus}
                onChange={(e) => setNumePropus(e.target.value)}
              />
            </div>
            <div className="verif-field" style={{ display: 'flex', gap: 10 }}>
              <div style={{ flex: 1 }}>
                <label className="verif-label">
                  Punct de plecare <span className="verif-optional">(opțional)</span>
                </label>
                <input
                  type="text"
                  className="verif-date"
                  style={{ width: '100%' }}
                  value={punctStart}
                  onChange={(e) => setPunctStart(e.target.value)}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label className="verif-label">
                  Punct final <span className="verif-optional">(opțional)</span>
                </label>
                <input
                  type="text"
                  className="verif-date"
                  style={{ width: '100%' }}
                  value={punctFinal}
                  onChange={(e) => setPunctFinal(e.target.value)}
                />
              </div>
            </div>
            <div className="verif-field">
              <label className="verif-label">
                Descriere <span className="verif-optional">(opțional)</span>
              </label>
              <textarea
                className="verif-comment"
                placeholder="Durată, dificultate aproximativă, accesibilitate iarna…"
                value={descriere}
                onChange={(e) => setDescriere(e.target.value)}
              />
            </div>
            <div className="verif-field">
              <label className="verif-label">
                Contact <span className="verif-optional">(opțional, pentru follow-up)</span>
              </label>
              <input
                type="text"
                className="verif-date"
                style={{ width: '100%' }}
                placeholder="Email sau Instagram"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
              />
            </div>
            <TurnstileWidget onToken={setToken} />
            {error && <p className="comment-empty">{error}</p>}
            <button
              type="button"
              className="eng-btn submit-verif-btn"
              onClick={handleSubmit}
              disabled={pending || !numePropus.trim()}
            >
              <span className="material-symbols-outlined">send</span>
              {pending ? 'Se trimite…' : 'Trimite propunerea'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
