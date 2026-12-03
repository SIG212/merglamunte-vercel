'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Dificultate, DrumCuStats, Masiv } from '@/lib/types';
import { normalize } from '@/lib/highlight';
import RoadCard from '@/components/RoadCard';
import PropunereModal from '@/components/PropunereModal';

export default function Explorer({
  masive,
  drumuri,
}: {
  masive: Masiv[];
  drumuri: DrumCuStats[];
}) {
  const [selectedMasive, setSelectedMasive] = useState<Set<string>>(new Set());
  const [selectedDiffs, setSelectedDiffs] = useState<Set<Dificultate>>(new Set());
  const [winterOnly, setWinterOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [openDropdown, setOpenDropdown] = useState<'masiv' | 'filter' | null>(null);
  const [propunereOpen, setPropunereOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  const masivBySlug = useMemo(() => new Map(masive.map((m) => [m.slug, m])), [masive]);

  const filtered = useMemo(() => {
    return drumuri.filter((d) => {
      if (selectedMasive.size > 0 && !selectedMasive.has(d.masivSlug)) return false;
      if (selectedDiffs.size > 0 && !selectedDiffs.has(d.dificultate)) return false;
      if (winterOnly && !d.accesibilIarna) return false;
      if (query) {
        const masivNume = masivBySlug.get(d.masivSlug)?.nume ?? '';
        const haystack = normalize(`${d.numeStart} ${d.numeFinal} ${masivNume}`);
        if (!haystack.includes(normalize(query))) return false;
      }
      return true;
    });
  }, [drumuri, selectedMasive, selectedDiffs, winterOnly, query, masivBySlug]);

  const grouped = useMemo(() => {
    const map = new Map<string, DrumCuStats[]>();
    for (const m of masive) map.set(m.slug, []);
    for (const d of filtered) {
      if (!map.has(d.masivSlug)) map.set(d.masivSlug, []);
      map.get(d.masivSlug)!.push(d);
    }
    return [...map.entries()].filter(([, roads]) => roads.length > 0);
  }, [filtered, masive]);

  function toggleMasiv(slug: string) {
    setSelectedMasive((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  }

  function toggleDiff(d: Dificultate) {
    setSelectedDiffs((prev) => {
      const next = new Set(prev);
      if (next.has(d)) next.delete(d);
      else next.add(d);
      return next;
    });
  }

  const masivBtnLabel =
    selectedMasive.size === 0
      ? 'Toate masivele'
      : selectedMasive.size === 1
        ? (masivBySlug.get([...selectedMasive][0])?.nume ?? 'Masiv')
        : `${selectedMasive.size} masive`;

  const filterCount = selectedDiffs.size + (winterOnly ? 1 : 0);
  const filterBtnLabel = filterCount === 0 ? 'Filtre' : `Filtre (${filterCount})`;

  return (
    <div ref={wrapRef}>
      <div className="toolbar-wrap">
        <div className="toolbar">
          <div className={`toolbar-item ${openDropdown === 'masiv' ? 'open' : ''}`}>
            <button
              type="button"
              className={`toolbar-btn ${selectedMasive.size > 0 ? 'has-active' : ''}`}
              onClick={() => setOpenDropdown((d) => (d === 'masiv' ? null : 'masiv'))}
            >
              <span className="material-symbols-outlined">terrain</span>
              <span>{masivBtnLabel}</span>
              <span className="material-symbols-outlined toolbar-btn-caret">expand_more</span>
            </button>
            <div className={`dropdown-panel ${openDropdown === 'masiv' ? 'open' : ''}`}>
              <div className="dropdown-section-label">Masiv</div>
              {masive.map((m) => (
                <label key={m.slug} className="dropdown-check">
                  <input
                    type="checkbox"
                    checked={selectedMasive.has(m.slug)}
                    onChange={() => toggleMasiv(m.slug)}
                  />
                  {m.nume}
                </label>
              ))}
              <label className="dropdown-check disabled">
                <input type="checkbox" disabled />
                Bucegi <span className="soon-tag">În curând</span>
              </label>
            </div>
          </div>

          <div className="search-item">
            <span className="material-symbols-outlined">search</span>
            <input
              type="text"
              placeholder="Caută un drum (ex. Burnei)"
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

          <div className={`toolbar-item ${openDropdown === 'filter' ? 'open' : ''}`}>
            <button
              type="button"
              className={`toolbar-btn ${filterCount > 0 ? 'has-active' : ''}`}
              onClick={() => setOpenDropdown((d) => (d === 'filter' ? null : 'filter'))}
            >
              <span className="material-symbols-outlined">tune</span>
              <span>{filterBtnLabel}</span>
              <span className="material-symbols-outlined toolbar-btn-caret">expand_more</span>
            </button>
            <div
              className={`dropdown-panel ${openDropdown === 'filter' ? 'open' : ''}`}
              style={{ left: 'auto', right: 0 }}
            >
              <div className="dropdown-section-label">Dificultate</div>
              <label className="dropdown-check">
                <input
                  type="checkbox"
                  checked={selectedDiffs.has(1)}
                  onChange={() => toggleDiff(1)}
                />
                1/3 — OK mașină normală
              </label>
              <label className="dropdown-check">
                <input
                  type="checkbox"
                  checked={selectedDiffs.has(2)}
                  onChange={() => toggleDiff(2)}
                />
                2/3 — Recomandat gardă înaltă
              </label>
              <label className="dropdown-check">
                <input
                  type="checkbox"
                  checked={selectedDiffs.has(3)}
                  onChange={() => toggleDiff(3)}
                />
                3/3 — Recomandat 4×4
              </label>
              <div className="dropdown-divider" />
              <div className="dropdown-section-label">Sezon</div>
              <label className="dropdown-check">
                <input
                  type="checkbox"
                  checked={winterOnly}
                  onChange={(e) => setWinterOnly(e.target.checked)}
                />
                ❄️ Accesibil iarna
              </label>
            </div>
          </div>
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
          <strong>{filtered.length}</strong> {filtered.length === 1 ? 'drum găsit' : 'drumuri găsite'}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state visible">
            <span className="material-symbols-outlined">search_off</span>
            <p>Niciun drum găsit</p>
            <span>Încearcă să elimini un filtru sau să cauți alt termen.</span>
            <button
              type="button"
              className="been-there-btn"
              style={{ marginTop: 14 }}
              onClick={() => setPropunereOpen(true)}
            >
              <span className="material-symbols-outlined">add_road</span>
              Propune acest drum
            </button>
          </div>
        ) : (
          grouped.map(([slug, roads]) => {
            const masiv = masivBySlug.get(slug);
            if (!masiv) return null;
            return (
              <div className="masiv-section" key={slug}>
                <div className="masiv-section-header">
                  <div className="masiv-section-title">
                    <span className="material-symbols-outlined">terrain</span>
                    {masiv.nume}
                  </div>
                  <span className="masiv-section-count">
                    {roads.length} {roads.length === 1 ? 'drum' : 'drumuri'}
                  </span>
                </div>
                <div className="roads-list">
                  {roads.map((d) => (
                    <RoadCard key={d.id} drum={d} query={query} />
                  ))}
                </div>
              </div>
            );
          })
        )}

        {filtered.length > 0 && (
          <div className="comment-form" style={{ borderTop: 'none', textAlign: 'center' }}>
            <button type="button" className="been-there-btn" onClick={() => setPropunereOpen(true)}>
              <span className="material-symbols-outlined">add_road</span>
              Nu găsești un drum? Propune-l
            </button>
          </div>
        )}
      </div>

      {propunereOpen && (
        <PropunereModal masive={masive} onClose={() => setPropunereOpen(false)} />
      )}
    </div>
  );
}
