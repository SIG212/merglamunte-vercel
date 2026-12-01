'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import type { Comentariu, DrumCuStats, Masiv, Rezultat, Vehicul } from '@/lib/types';
import {
  DIFF_LABEL,
  REZULTAT_LABEL,
  VEHICUL_LABEL,
  freshnessDayLabel,
  roadCaption,
  vehicleInfo,
} from '@/lib/vocabular';
import { VehicleIcon } from '@/lib/icons';
import { addComentariu, addLike, addPoza, addVerificare } from '@/lib/actions';
import TurnstileWidget, { TURNSTILE_CONFIGURED } from '@/components/TurnstileWidget';

function commentTimeLabel(createdAt: string): string {
  const daysAgo = Math.floor((Date.now() - new Date(createdAt).getTime()) / (1000 * 60 * 60 * 24));
  return freshnessDayLabel(daysAgo);
}

export default function DrumDetail({
  masiv,
  drum,
  comentarii,
}: {
  masiv: Masiv;
  drum: DrumCuStats;
  comentarii: Comentariu[];
}) {
  const v = vehicleInfo(drum.dificultate);
  const [liked, setLiked] = useState(false);
  const [likePending, startLikeTransition] = useTransition();
  const [modalOpen, setModalOpen] = useState(false);

  const shownPhotos = Math.min(drum.poze, 5);

  function handleLike() {
    if (liked || likePending) return;
    setLiked(true);
    startLikeTransition(() => {
      addLike(drum.id);
    });
  }

  return (
    <div className="detail-wrap">
      <Link href="/drumuri-acces" className="back-link">
        <span className="material-symbols-outlined">arrow_back</span>
        Înapoi la listă
      </Link>

      <div className="breadcrumb">
        <Link href="/drumuri-acces">Acasă</Link>
        <span className="sep">›</span>
        <Link href={`/drumuri-acces/${masiv.slug}`}>{masiv.nume}</Link>
        <span className="sep">›</span>
        <span>
          {drum.numeStart} – {drum.numeFinal}
        </span>
      </div>

      <h1 className="detail-title">
        {drum.numeStart} <span className="sep">→</span> {drum.numeFinal}
      </h1>
      <div className="detail-subtitle">
        {masiv.nume} · {masiv.regiune}
      </div>

      {drum.verif && (
        <div className="freshness-banner">
          <span className="material-symbols-outlined">verified</span>
          Confirmat {freshnessDayLabel(drum.verif.daysAgo)} de un membru · {drum.verif.count}{' '}
          {drum.verif.count === 1 ? 'confirmare' : 'confirmări'} în ultima lună
        </div>
      )}

      <div className="detail-card">
        <div className="quick-facts">
          <div className="quick-fact">
            <div
              className={`vehicle-icon-inline ${v.cls}`}
              style={{ width: 20, height: 20, margin: '0 auto 6px' }}
            >
              <VehicleIcon icon={v.icon} />
            </div>
            <div className="quick-fact-label">Vehicul</div>
            <div className={`quick-fact-value ${v.cls}`}>{v.label}</div>
          </div>
          <div className="quick-fact">
            <span className="material-symbols-outlined" style={{ color: 'var(--text-3)' }}>
              schedule
            </span>
            <div className="quick-fact-label">Durată</div>
            <div className="quick-fact-value">{drum.durataText || '—'}</div>
          </div>
          <div className="quick-fact">
            <span className={`material-symbols-outlined meta-diff-${drum.dificultate}`}>
              bar_chart
            </span>
            <div className="quick-fact-label">Dificultate</div>
            <div className={`quick-fact-value meta-diff-${drum.dificultate}`}>
              {DIFF_LABEL[drum.dificultate]}
            </div>
          </div>
        </div>
        <div className="detail-desc">{roadCaption(drum.dificultate, drum.accesibilIarna)}</div>
        <div className="detail-engagement">
          <button
            type="button"
            className={`eng-btn ${liked ? 'liked' : ''}`}
            onClick={handleLike}
            disabled={liked}
          >
            <span className="material-symbols-outlined">thumb_up</span>
            <span>{drum.likes + (liked ? 1 : 0)}</span>&nbsp;aprecieri
          </button>
          <a
            href="#comments-section"
            className="eng-btn"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('comments-section')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span className="material-symbols-outlined">mode_comment</span>
            {drum.comentarii}&nbsp;comentarii
          </a>
          <a
            href="#gallery-section"
            className="eng-btn"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('gallery-section')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span className="material-symbols-outlined">photo_camera</span>
            {drum.poze}&nbsp;poze
          </a>
        </div>
      </div>

      <div className="comment-form" style={{ marginBottom: 16 }}>
        <button type="button" className="been-there-btn" onClick={() => setModalOpen(true)}>
          <span className="material-symbols-outlined">directions_car</span>
          Am fost recent pe acolo
        </button>
      </div>

      <div className="disclaimer-note">
        <span className="material-symbols-outlined">info</span>
        <span>
          Informațiile de mai sus sunt recomandări obținute de la alți membri, nu o garanție
          despre starea drumului. Condițiile se pot schimba des: vreme, lucrări, alunecări de
          teren, avalanșe etc.
        </span>
      </div>

      <div className="section-title" id="gallery-section">
        <span className="material-symbols-outlined">photo_camera</span>
        Poze ({drum.poze})
      </div>
      <div className="photo-grid">
        {Array.from({ length: shownPhotos }).map((_, i) => {
          const isLastWithMore = i === shownPhotos - 1 && drum.poze > shownPhotos;
          return (
            <div className="photo-tile" key={i}>
              <span className="material-symbols-outlined">photo_camera</span>
              {isLastWithMore && (
                <div className="photo-tile-badge">+{drum.poze - shownPhotos + 1}</div>
              )}
            </div>
          );
        })}
        <AddPhotoTile drumId={drum.id} />
      </div>

      <div className="section-title" id="comments-section">
        <span className="material-symbols-outlined">mode_comment</span>
        Comentarii ({drum.comentarii})
      </div>
      <div className="detail-card" style={{ padding: '16px 20px' }}>
        <CommentsList comentarii={comentarii} />
        <CommentForm drumId={drum.id} />
      </div>

      {modalOpen && (
        <VerifModal drumId={drum.id} onClose={() => setModalOpen(false)} />
      )}
    </div>
  );
}

function AddPhotoTile({ drumId }: { drumId: number }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="photo-tile add-photo" onClick={() => setOpen(true)}>
        <span className="material-symbols-outlined">add_a_photo</span>
        Adaugă poză
      </button>
      {open && <PhotoUploadModal drumId={drumId} onClose={() => setOpen(false)} />}
    </>
  );
}

function PhotoUploadModal({ drumId, onClose }: { drumId: number; onClose: () => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [pending, startTransition] = useTransition();

  function handleFile(f: File | null) {
    setFile(f);
    setError('');
    if (preview) URL.revokeObjectURL(preview);
    setPreview(f ? URL.createObjectURL(f) : null);
  }

  function handleSubmit() {
    if (!file) {
      setError('Alege o poză mai întâi.');
      return;
    }
    if (TURNSTILE_CONFIGURED && !token) {
      setError('Confirmă verificarea anti-spam.');
      return;
    }
    setError('');
    startTransition(async () => {
      const formData = new FormData();
      formData.set('poza', file);
      const res = await addPoza(drumId, formData, token);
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
            <span className="material-symbols-outlined">add_a_photo</span>
            Adaugă poză
          </div>
          <button type="button" className="modal-close" onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {sent ? (
          <p className="comment-empty">
            Mulțumim! Poza a fost trimisă spre moderare și va apărea aici odată aprobată.
          </p>
        ) : (
          <>
            <div className="verif-field">
              <label
                className="photo-tile"
                style={{ width: '100%', height: 140, cursor: 'pointer', overflow: 'hidden' }}
              >
                {preview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={preview}
                    alt="Previzualizare"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <>
                    <span className="material-symbols-outlined">add_a_photo</span>
                    Alege o poză (JPG, PNG sau WEBP, max 8MB)
                  </>
                )}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  style={{ display: 'none' }}
                  onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
                />
              </label>
            </div>
            <TurnstileWidget onToken={setToken} />
            {error && <p className="comment-empty">{error}</p>}
            <button
              type="button"
              className="eng-btn submit-verif-btn"
              onClick={handleSubmit}
              disabled={pending || !file}
            >
              <span className="material-symbols-outlined">send</span>
              {pending ? 'Se trimite…' : 'Trimite poza'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function CommentsList({ comentarii }: { comentarii: Comentariu[] }) {
  if (comentarii.length === 0) {
    return <p className="comment-empty">Niciun comentariu încă. Fii primul care împărtășește experiența.</p>;
  }
  return (
    <>
      {comentarii.map((c) => (
        <div className="comment-item" key={c.id}>
          <div className="comment-head">
            <div className="comment-avatar">V</div>
            <span className="comment-name">Vizitator</span>
            <span className="comment-time">· {commentTimeLabel(c.createdAt)}</span>
          </div>
          <div className="comment-text">{c.text}</div>
        </div>
      ))}
    </>
  );
}

function CommentForm({ drumId }: { drumId: number }) {
  const [text, setText] = useState('');
  const [token, setToken] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');
  const [pending, startTransition] = useTransition();

  function handleSubmit() {
    if (!text.trim()) return;
    if (TURNSTILE_CONFIGURED && !token) {
      setError('Confirmă verificarea anti-spam.');
      setStatus('error');
      return;
    }
    startTransition(async () => {
      const res = await addComentariu(drumId, text, token);
      if (res.ok) {
        setText('');
        setStatus('sent');
      } else {
        setError(res.error ?? 'A apărut o eroare.');
        setStatus('error');
      }
    });
  }

  if (status === 'sent') {
    return (
      <div className="comment-form">
        <p className="comment-empty">
          Mulțumim! Comentariul tău a fost trimis spre moderare și va apărea aici odată aprobat.
        </p>
      </div>
    );
  }

  return (
    <div className="comment-form">
      <textarea
        placeholder="Scrie un comentariu despre acest drum…"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <TurnstileWidget onToken={setToken} />
      {status === 'error' && <p className="comment-empty">{error}</p>}
      <button type="button" className="eng-btn" onClick={handleSubmit} disabled={pending || !text.trim()}>
        <span className="material-symbols-outlined">send</span>
        {pending ? 'Se trimite…' : 'Trimite comentariu'}
      </button>
    </div>
  );
}

function VerifModal({ drumId, onClose }: { drumId: number; onClose: () => void }) {
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [vehicul, setVehicul] = useState<Vehicul | null>(null);
  const [rezultat, setRezultat] = useState<Rezultat | null>(null);
  const [comentariu, setComentariu] = useState('');
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [pending, startTransition] = useTransition();

  function handleSubmit() {
    if (!vehicul || !rezultat) {
      setError('Selectează mașina și cum a fost drumul înainte de a trimite.');
      return;
    }
    if (TURNSTILE_CONFIGURED && !token) {
      setError('Confirmă verificarea anti-spam.');
      return;
    }
    setError('');
    startTransition(async () => {
      const res = await addVerificare({
        drumId,
        dataParcurgere: date,
        vehicul,
        rezultat,
        comentariu,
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
            <span className="material-symbols-outlined">directions_car</span>
            Am fost recent pe acolo
          </div>
          <button type="button" className="modal-close" onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {sent ? (
          <p className="comment-empty">
            Mulțumim! Raportul tău a fost trimis spre moderare. Odată aprobat, va apărea ca o
            confirmare recentă — clasificarea oficială a drumului rămâne neschimbată.
          </p>
        ) : (
          <>
            <div className="verif-field">
              <label className="verif-label">Când ai făcut drumul?</label>
              <input
                type="date"
                className="verif-date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="verif-field">
              <label className="verif-label">Cu ce mașină ai mers?</label>
              <div className="option-group">
                {(Object.keys(VEHICUL_LABEL) as Vehicul[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={`option-btn ${vehicul === key ? 'active' : ''}`}
                    onClick={() => setVehicul(key)}
                  >
                    {VEHICUL_LABEL[key]}
                  </button>
                ))}
              </div>
            </div>
            <div className="verif-field">
              <label className="verif-label">Cum a fost?</label>
              <div className="option-group option-group-result">
                <button
                  type="button"
                  className={`option-btn result-ok ${rezultat === 'ok' ? 'active' : ''}`}
                  onClick={() => setRezultat('ok')}
                >
                  {REZULTAT_LABEL.ok}
                </button>
                <button
                  type="button"
                  className={`option-btn result-caution ${rezultat === 'atentie' ? 'active' : ''}`}
                  onClick={() => setRezultat('atentie')}
                >
                  {REZULTAT_LABEL.atentie}
                </button>
                <button
                  type="button"
                  className={`option-btn result-fail ${rezultat === 'esuat' ? 'active' : ''}`}
                  onClick={() => setRezultat('esuat')}
                >
                  {REZULTAT_LABEL.esuat}
                </button>
              </div>
            </div>
            <div className="verif-field">
              <label className="verif-label">
                Comentariu <span className="verif-optional">(opțional)</span>
              </label>
              <textarea
                className="verif-comment"
                placeholder="Ex. pod căzut la km 3"
                value={comentariu}
                onChange={(e) => setComentariu(e.target.value)}
              />
            </div>
            <div className="verif-field">
              <label className="verif-label">
                Poze <span className="verif-optional">(opțional)</span>
              </label>
              <div className="photo-grid" style={{ marginTop: 2 }}>
                <AddPhotoTile drumId={drumId} />
              </div>
            </div>
            <TurnstileWidget onToken={setToken} />
            {error && <p className="comment-empty">{error}</p>}
            <button
              type="button"
              className="eng-btn submit-verif-btn"
              onClick={handleSubmit}
              disabled={pending}
            >
              <span className="material-symbols-outlined">send</span>
              {pending ? 'Se trimite…' : 'Trimite raportul'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
