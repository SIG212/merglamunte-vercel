'use client';

import { useMemo, useState, useTransition } from 'react';
import Link from 'next/link';
import { updateDrumSeo, type DrumSeoRow } from '@/lib/admin-actions';

export default function SeoEditor({ drumuri }: { drumuri: DrumSeoRow[] }) {
  const byMasiv = useMemo(() => {
    const groups = new Map<string, DrumSeoRow[]>();
    for (const d of drumuri) {
      const key = d.masivNume;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(d);
    }
    return Array.from(groups.entries());
  }, [drumuri]);

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '32px 16px 64px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--alpine-slate)' }}>SEO — Drumuri acces</h1>
        <Link href="/admin/drumuri-acces" className="modal-close" style={{ fontSize: 13, fontWeight: 700 }}>
          Înapoi la moderare
        </Link>
      </div>
      <p style={{ fontSize: 13, color: 'var(--text-3)', marginBottom: 24 }}>
        Titlu și descriere custom pentru &lt;title&gt;/meta description ale paginii fiecărui drum
        (ex. <code>/drumuri/fagaras/stana-lui-burnei</code>). Lasă gol pentru titlul/descrierea
        generate automat. Pentru titlu poți lista mai multe variante de căutare separate prin
        &quot;;&quot; (ex. &quot;Stare drum Stâna lui Burnei; Drum Burnei; Drum Nucșoara-Burnei&quot;) —
        acestea apar și ca meta keywords.
      </p>

      {byMasiv.map(([masivNume, rows]) => (
        <div key={masivNume} style={{ marginBottom: 32 }}>
          <h2
            style={{
              fontSize: 14,
              fontWeight: 800,
              color: 'var(--text-3)',
              textTransform: 'uppercase',
              letterSpacing: '.05em',
              marginBottom: 10,
            }}
          >
            {masivNume}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {rows.map((d) => (
              <DrumRow key={d.id} drum={d} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function DrumRow({ drum }: { drum: DrumSeoRow }) {
  const [seoTitle, setSeoTitle] = useState(drum.seoTitle ?? '');
  const [seoDescription, setSeoDescription] = useState(drum.seoDescription ?? '');
  const [pending, startTransition] = useTransition();
  const [savedAt, setSavedAt] = useState<number | null>(null);

  const dirty = seoTitle !== (drum.seoTitle ?? '') || seoDescription !== (drum.seoDescription ?? '');

  function save() {
    startTransition(async () => {
      await updateDrumSeo(drum.id, seoTitle, seoDescription);
      setSavedAt(Date.now());
    });
  }

  return (
    <div className="detail-card" style={{ padding: '14px 18px' }}>
      <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-2)', marginBottom: 2 }}>
        {drum.numeStart} – {drum.numeFinal}
      </p>
      <p style={{ fontSize: 11.5, color: 'var(--text-3)', marginBottom: 10 }}>
        /drumuri/{drum.masivSlug}/{drum.slug}
      </p>

      <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, color: 'var(--text-3)', marginBottom: 4 }}>
        Titlu SEO (gol = automat)
      </label>
      <input
        type="text"
        value={seoTitle}
        onChange={(e) => setSeoTitle(e.target.value)}
        placeholder={`${drum.numeStart} → ${drum.numeFinal} | ${drum.masivNume} | MergLaMunte`}
        style={{
          width: '100%',
          padding: '8px 10px',
          fontSize: 13,
          borderRadius: 8,
          border: '1px solid var(--border)',
          marginBottom: 10,
        }}
      />

      <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, color: 'var(--text-3)', marginBottom: 4 }}>
        Descriere SEO (gol = automat)
      </label>
      <textarea
        value={seoDescription}
        onChange={(e) => setSeoDescription(e.target.value)}
        rows={2}
        style={{
          width: '100%',
          padding: '8px 10px',
          fontSize: 13,
          borderRadius: 8,
          border: '1px solid var(--border)',
          marginBottom: 10,
          resize: 'vertical',
          fontFamily: 'inherit',
        }}
      />

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button type="button" className="eng-btn liked" onClick={save} disabled={pending || !dirty}>
          {pending ? 'Se salvează…' : 'Salvează'}
        </button>
        {!dirty && savedAt && (
          <span style={{ fontSize: 12, color: 'var(--text-3)' }}>Salvat.</span>
        )}
      </div>
    </div>
  );
}
