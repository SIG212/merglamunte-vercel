'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { Dificultate, DrumCuStats, Masiv } from '@/lib/types';
import { normalize } from '@/lib/highlight';
import RoadCard from '@/components/RoadCard';

export default function MasivDrumuriList({
  masiv,
  drumuri,
}: {
  masiv: Masiv;
  drumuri: DrumCuStats[];
}) {
  const [selectedDiffs, setSelectedDiffs] = useState<Set<Dificultate>>(new Set());
  const [winterOnly, setWinterOnly] = useState(false);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return drumuri.filter((d) => {
      if (selectedDiffs.size > 0 && !selectedDiffs.has(d.dificultate)) return false;
      if (winterOnly && !d.accesibilIarna) return false;
      if (query) {
        const haystack = normalize(`${d.numeStart} ${d.numeFinal}`);
        if (!haystack.includes(normalize(query))) return false;
      }
      return true;
    });
  }, [drumuri, selectedDiffs, winterOnly, query]);

  function toggleDiff(d: Dificultate) {
    setSelectedDiffs((prev) => {
      const next = new Set(prev);
      if (next.has(d)) next.delete(d);
      else next.add(d);
      return next;
    });
  }

  const filterCount = selectedDiffs.size + (winterOnly ? 1 : 0);

  return (
    <>
      <div className="page-header">
        <div className="page-header-inner">
          <div className="page-label">
            <Link href="/drumuri-acces">MergLaMunte</Link>
          </div>
          <h1 className="page-title">{masiv.nume}</h1>
          <p className="page-desc">
            Drumuri de acces cu mașina din {masiv.nume} ({masiv.regiune}). Vezi dificultatea,
            vehiculul recomandat și ultimele confirmări de la comunitate.
          </p>
        </div>
      </div>

      <div className="toolbar-wrap">
        <div className="toolbar">
          <div className="search-item">
            <span className="material-symbols-outlined">search</span>
            <input
              type="text"
              placeholder="Caută un drum"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <span
              className={`material-symbols-outlined search-clear ${query ? 'visible' : ''}`}
              onClick={() => setQuery('')}
            >
              close
            </span>
          </div>
          <button
            type="button"
            className={`toolbar-btn ${selectedDiffs.has(1) ? 'has-active' : ''}`}
            onClick={() => toggleDiff(1)}
          >
            1/3
          </button>
          <button
            type="button"
            className={`toolbar-btn ${selectedDiffs.has(2) ? 'has-active' : ''}`}
            onClick={() => toggleDiff(2)}
          >
            2/3
          </button>
          <button
            type="button"
            className={`toolbar-btn ${selectedDiffs.has(3) ? 'has-active' : ''}`}
            onClick={() => toggleDiff(3)}
          >
            3/3
          </button>
          <button
            type="button"
            className={`toolbar-btn ${winterOnly ? 'has-active' : ''}`}
            onClick={() => setWinterOnly((v) => !v)}
          >
            ❄️ Iarna
          </button>
        </div>
      </div>

      <div className="results-main">
        <div className="disclaimer-note">
          <span className="material-symbols-outlined">info</span>
          <span>
            Informațiile de mai jos sunt recomandări obținute de la alți membri, nu o garanție
            despre starea drumului. Condițiile se pot schimba des: vreme, lucrări, alunecări de
            teren, avalanșe etc.
          </span>
        </div>

        <div className="results-count">
          <strong>{filtered.length}</strong>{' '}
          {filtered.length === 1 ? 'drum găsit' : 'drumuri găsite'}
          {filterCount > 0 ? ` (${filterCount} ${filterCount === 1 ? 'filtru activ' : 'filtre active'})` : ''}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state visible">
            <span className="material-symbols-outlined">search_off</span>
            <p>Niciun drum găsit</p>
            <span>Încearcă să elimini un filtru sau să cauți alt termen.</span>
          </div>
        ) : (
          <div className="roads-list">
            {filtered.map((d) => (
              <RoadCard key={d.id} drum={d} query={query} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
