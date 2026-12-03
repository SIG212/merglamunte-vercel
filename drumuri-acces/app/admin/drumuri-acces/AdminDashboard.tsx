'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  adminLogout,
  moderateComentariu,
  moderatePoza,
  moderateVerificare,
  moderatePropunere,
  type PendingComentariu,
  type PendingPoza,
  type PendingVerificare,
  type PendingPropunere,
} from '@/lib/admin-actions';

function fmt(dateStr: string) {
  return new Date(dateStr).toLocaleString('ro-RO', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function AdminDashboard({
  comentarii,
  poze,
  verificari,
  propuneri,
}: {
  comentarii: PendingComentariu[];
  poze: PendingPoza[];
  verificari: PendingVerificare[];
  propuneri: PendingPropunere[];
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const totalPending = comentarii.length + poze.length + verificari.length + propuneri.length;

  function run(action: () => Promise<unknown>) {
    startTransition(async () => {
      await action();
      router.refresh();
    });
  }

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '32px 16px 64px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--alpine-slate)' }}>
          Moderare — Drumuri acces
          {totalPending > 0 && (
            <span style={{ marginLeft: 8, fontSize: 13, fontWeight: 700, color: 'var(--text-3)' }}>
              ({totalPending} în așteptare)
            </span>
          )}
        </h1>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          <Link href="/admin/drumuri-acces/seo" className="modal-close" style={{ fontSize: 13, fontWeight: 700 }}>
            SEO
          </Link>
          <button
            type="button"
            className="modal-close"
            style={{ fontSize: 13, fontWeight: 700 }}
            onClick={() =>
              run(async () => {
                await adminLogout();
                router.push('/admin/drumuri-acces/login');
              })
            }
          >
            Ieși
          </button>
        </div>
      </div>

      <Section title={`Comentarii (${comentarii.length})`}>
        {comentarii.length === 0 && <Empty />}
        {comentarii.map((c) => (
          <Item key={c.id} meta={`${c.masivNume} · ${c.drumNumeStart} – ${c.drumNumeFinal} · ${fmt(c.createdAt)}`}>
            <p style={{ fontSize: 13.5, color: 'var(--text-2)', marginBottom: 10 }}>{c.text}</p>
            <Actions
              onApprove={() => run(() => moderateComentariu(c.id, true))}
              onReject={() => run(() => moderateComentariu(c.id, false))}
              disabled={pending}
            />
          </Item>
        ))}
      </Section>

      <Section title={`Poze (${poze.length})`}>
        {poze.length === 0 && <Empty />}
        {poze.map((p) => (
          <Item key={p.id} meta={`${p.masivNume} · ${p.drumNumeStart} – ${p.drumNumeFinal} · ${fmt(p.createdAt)}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.url}
              alt=""
              style={{ maxWidth: 220, maxHeight: 160, borderRadius: 10, marginBottom: 10, display: 'block' }}
            />
            <Actions
              onApprove={() => run(() => moderatePoza(p.id, true))}
              onReject={() => run(() => moderatePoza(p.id, false))}
              disabled={pending}
            />
          </Item>
        ))}
      </Section>

      <Section title={`Verificări "Am fost recent pe acolo" (${verificari.length})`}>
        {verificari.length === 0 && <Empty />}
        {verificari.map((v) => (
          <Item
            key={v.id}
            meta={`${v.masivNume} · ${v.drumNumeStart} – ${v.drumNumeFinal} · ${fmt(v.createdAt)}`}
          >
            <p style={{ fontSize: 13.5, color: 'var(--text-2)', marginBottom: 10 }}>
              {v.dataParcurgere} · {v.vehicul} · {v.rezultat}
              {v.comentariu && <> — {v.comentariu}</>}
            </p>
            <Actions
              onApprove={() => run(() => moderateVerificare(v.id, true))}
              onReject={() => run(() => moderateVerificare(v.id, false))}
              disabled={pending}
            />
          </Item>
        ))}
      </Section>

      <Section title={`Propuneri drumuri noi (${propuneri.length})`}>
        {propuneri.length === 0 && <Empty />}
        {propuneri.map((p) => (
          <Item key={p.id} meta={fmt(p.createdAt)}>
            <p style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-2)' }}>{p.numePropus}</p>
            {(p.punctStart || p.punctFinal) && (
              <p style={{ fontSize: 12.5, color: 'var(--text-3)' }}>
                {p.punctStart} {p.punctStart && p.punctFinal && '→'} {p.punctFinal}
              </p>
            )}
            {p.descriere && (
              <p style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 4 }}>{p.descriere}</p>
            )}
            {p.contact && (
              <p style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 4 }}>Contact: {p.contact}</p>
            )}
            <div style={{ marginTop: 10 }}>
              <Actions
                onApprove={() => run(() => moderatePropunere(p.id, 'approved'))}
                onReject={() => run(() => moderatePropunere(p.id, 'rejected'))}
                disabled={pending}
                approveLabel="Aprobă"
                rejectLabel="Respinge"
              />
            </div>
          </Item>
        ))}
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ fontSize: 14, fontWeight: 800, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 10 }}>
        {title}
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>{children}</div>
    </div>
  );
}

function Item({ meta, children }: { meta: string; children: React.ReactNode }) {
  return (
    <div className="detail-card" style={{ padding: '14px 18px' }}>
      <p style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-3)', marginBottom: 8 }}>{meta}</p>
      {children}
    </div>
  );
}

function Empty() {
  return <p className="comment-empty">Nimic în așteptare.</p>;
}

function Actions({
  onApprove,
  onReject,
  disabled,
  approveLabel = 'Aprobă',
  rejectLabel = 'Șterge',
}: {
  onApprove: () => void;
  onReject: () => void;
  disabled: boolean;
  approveLabel?: string;
  rejectLabel?: string;
}) {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <button type="button" className="eng-btn liked" onClick={onApprove} disabled={disabled}>
        {approveLabel}
      </button>
      <button type="button" className="eng-btn" onClick={onReject} disabled={disabled}>
        {rejectLabel}
      </button>
    </div>
  );
}
