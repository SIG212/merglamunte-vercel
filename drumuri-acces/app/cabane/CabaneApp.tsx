'use client';

import { useMemo, useState } from 'react';
import { CABANE, type Cabana } from '@/lib/cabane/data';
import styles from './cabane.module.css';

function scoreClass(n: number) {
  if (n >= 4.5) return styles['sc-a'];
  if (n >= 4.0) return styles['sc-b'];
  if (n >= 3.5) return styles['sc-c'];
  return styles['sc-d'];
}
function zoneClass(z: string) {
  if (z === 'Meridionali') return styles.zm;
  if (z === 'Orientali') return styles.zo;
  return styles.zoc;
}
function openBadge(d: string) {
  if (d === 'Da') return <span className={`${styles['cb-badge']} ${styles['bd-yes']}`}>Da</span>;
  if (d === 'Nu') return <span className={`${styles['cb-badge']} ${styles['bd-no']}`}>Nu</span>;
  if (d === 'Renovare') return <span className={`${styles['cb-badge']} ${styles['bd-sp']}`}>Renovare</span>;
  if (d === 'Inchisa definitiv')
    return <span className={`${styles['cb-badge']} ${styles['bd-cl']}`}>Închisă definitiv</span>;
  return <span className={`${styles['cb-badge']} ${styles['bd-sp']}`}>{d}</span>;
}
function Stars({ n }: { n: number | null | undefined }) {
  if (n === null || n === undefined) return <span style={{ fontSize: 10, color: '#8a8278' }}>n/a</span>;
  return (
    <div className={styles['cb-stars']}>
      {[1, 2, 3, 4, 5].map(i => (
        <div key={i} className={`${styles['cb-star']} ${i <= n ? styles.on : ''}`} />
      ))}
    </div>
  );
}
function CardStars({ n }: { n: number | null | undefined }) {
  if (n === null || n === undefined) return <div style={{ fontSize: 10, color: '#8a8278' }}>n/a</div>;
  return (
    <div className={styles['card-score-stars']}>
      {[1, 2, 3, 4, 5].map(i => (
        <div key={i} className={`${styles['card-score-star']} ${i <= n ? styles.on : ''}`} />
      ))}
    </div>
  );
}
function zonaBadge(z: string) {
  const cls = z === 'Meridionali' ? styles['cbadge-purple'] : z === 'Orientali' ? styles['cbadge-green'] : styles['cbadge-amber'];
  return <span className={`${styles.cbadge} ${cls}`}>{z}</span>;
}
function cardBadge(c: string) {
  return c === 'Da' ? (
    <span className={`${styles.cbadge} ${styles['cbadge-green']}`}>Card</span>
  ) : (
    <span className={`${styles.cbadge} ${styles['cbadge-gray']}`}>Fără card</span>
  );
}
function deschisBadge(d: string) {
  if (d === 'Da') return <span className={`${styles.cbadge} ${styles['cbadge-green']}`}>Deschisă tot anul</span>;
  if (d === 'Nu') return <span className={`${styles.cbadge} ${styles['cbadge-gray']}`}>Sezonieră</span>;
  if (d === 'Renovare') return <span className={`${styles.cbadge} ${styles['cbadge-amber']}`}>Renovare</span>;
  if (d === 'Inchisa definitiv')
    return (
      <span className={styles.cbadge} style={{ background: 'var(--red-l)', color: 'var(--red)' }}>
        Închisă definitiv
      </span>
    );
  return <span className={`${styles.cbadge} ${styles['cbadge-amber']}`}>{d}</span>;
}
function notaStyle(n: number): React.CSSProperties {
  if (n >= 4.5) return { background: '#e8f2eb', color: '#2d5a3d' };
  if (n >= 4.0) return { background: '#e8f0f8', color: '#1e4d7b' };
  if (n >= 3.5) return { background: '#fdf3e0', color: '#c8820a' };
  return { background: '#faeae8', color: '#9b3328' };
}
const DIFF_COLORS = ['#2d5a3d', '#4a8c61', '#c8820a', '#9b3328', '#6b1f17'];

export default function CabaneApp() {
  const [q, setQ] = useState('');
  const [zona, setZona] = useState('');
  const [open, setOpen] = useState('');
  const [sort, setSort] = useState('nota');

  const filtered = useMemo(() => {
    const data = CABANE.filter(c => {
      if (q && c.name.toLowerCase().indexOf(q.toLowerCase()) === -1 && (c.sub || '').toLowerCase().indexOf(q.toLowerCase()) === -1) return false;
      if (zona && c.zona !== zona) return false;
      if (open === 'Da' && c.deschisa !== 'Da') return false;
      if (open === 'card' && c.card !== 'Da') return false;
      return true;
    });
    data.sort((a, b) => {
      if (sort === 'numar') return a.numar - b.numar;
      if (sort === 'dificultate') return (a.dificultate || 0) - (b.dificultate || 0);
      return ((b as any)[sort] || 0) - ((a as any)[sort] || 0);
    });
    return data;
  }, [q, zona, open, sort]);

  const avg = filtered.length ? (filtered.reduce((s, c) => s + c.nota, 0) / filtered.length).toFixed(2) : '–';
  const cardCount = filtered.filter(c => c.card === 'Da').length;
  const openCount = filtered.filter(c => c.deschisa === 'Da').length;

  const sortedForCards = useMemo(() => [...CABANE].sort((a, b) => b.nota - a.nota), []);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles['hero-bg']} />
        <div className={styles['hero-texture']} />
        <svg
          className={styles['hero-peak']}
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 200 L0 140 L120 80 L240 120 L360 40 L480 100 L600 20 L720 90 L840 10 L960 70 L1080 30 L1200 85 L1320 45 L1440 100 L1440 200 Z"
            fill="#1c1814"
          />
        </svg>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className={styles['hero-kicker']}>Ghidul definitiv · Carpații Românești</div>
          <h1>
            Topul <em>cabanelor</em>
            <br />
            din Carpați
          </h1>
          <p className={styles['hero-sub']}>
            30 de cabane evaluate metodic după criterii obiective — de la priveliște și confort
            până la dificultatea accesului. Un ghid pentru drumeții care vor să aleagă informat.
          </p>
          <div className={styles['hero-meta']}>
            <div className={styles['hero-meta-item']}><span>30</span><span>cabane evaluate</span></div>
            <div className={styles['hero-meta-item']}><span>3</span><span>zone montane</span></div>
            <div className={styles['hero-meta-item']}><span>7</span><span>criterii de evaluare</span></div>
            <div className={styles['hero-meta-item']}><span>2025</span><span>ultima actualizare</span></div>
          </div>
        </div>
      </section>

      <section className={`${styles.intro} ${styles.section}`}>
        <div className={styles.container}>
          <div className={styles['intro-grid']}>
            <div className={styles['intro-text']}>
              <div className={styles['section-label']}>De ce contează alegerea</div>
              <h2 className={styles['section-title']}>
                Nu toate cabanele
                <br />
                sunt <em>egale</em>
              </h2>
              <div className={styles.divider} />
              <p>
                Carpații românești ascund o rețea de cabane montane construite de-a lungul
                deceniilor — unele impecabile, altele rămase în urmă. Diferența dintre o
                experiență memorabilă și una dezamăgitoare poate fi o alegere de câteva secunde
                pe hartă. Acest ghid există pentru că nu am găsit nicăieri o sinteză cinstită,
                bazată pe criterii clare și comparabile.
              </p>
              <p>
                Am evaluat 30 de cabane din Carpații Meridionali, Orientali și Occidentali după
                șapte criterii independente. Fiecare criteriu contribuie proporțional la o notă
                finală unică — nu o medie simplă, ci un scor ponderat care reflectă ce contează
                cel mai mult pentru un drumeț obișnuit.
              </p>
            </div>
            <div className={styles['intro-aside']}>
              <div className={styles['aside-fact']}>
                <span className={styles['aside-fact-num']}>4.79</span>
                <span className={styles['aside-fact-label']}>
                  Nota maximă
                  <br />
                  Cabana Dochia · Ceahlău
                </span>
              </div>
              <div className={styles['aside-divider']} />
              <div className={styles['aside-fact']}>
                <span className={styles['aside-fact-num']}>20/30</span>
                <span className={styles['aside-fact-label']}>
                  Cabane deschise
                  <br />
                  tot parcursul anului
                </span>
              </div>
              <div className={styles['aside-divider']} />
              <div className={styles['aside-fact']}>
                <span className={styles['aside-fact-num']}>7/30</span>
                <span className={styles['aside-fact-label']}>
                  Acceptă plata
                  <br />
                  cu cardul bancar
                </span>
              </div>
              <div className={styles['aside-divider']} />
              <div className={styles['aside-fact']}>
                <span className={styles['aside-fact-num']}>2505 m</span>
                <span className={styles['aside-fact-label']}>
                  Cea mai înaltă
                  <br />
                  Cabana Omu · Bucegi
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles['scor-section']} ${styles.section}`}>
        <div className={styles.container}>
          <div className={styles['section-label']}>Metodologie</div>
          <h2 className={styles['section-title']}>
            Cum am calculat
            <br />
            <em>scorul</em>
          </h2>
          <p style={{ color: '#a09a94', maxWidth: 580, fontWeight: 300, fontSize: '1.05rem', lineHeight: 1.75, marginTop: '.5rem' }}>
            Fiecare cabană a fost evaluată pe șase dimensiuni notate de la 1 la 5. Nota finală
            este media aritmetică a acestora, la care se adaugă nota Google ca factor de
            corecție externă.
          </p>
          <div className={styles['scor-grid']}>
            {[
              { icon: '🚽', bg: '#2d5a3d22', name: 'Toalete', label: 'De la toalete ecologice exterioare până la grupuri sanitare interioare complete' },
              { icon: '🏔', bg: '#c8820a22', name: 'Priveliște', label: 'Orientarea față de lanț muntos, diferența de nivel vizibilă și expunerea spre răsărit sau apus' },
              { icon: '🍲', bg: '#1e4d7b22', name: 'Mâncare', label: 'De la absența completă a hranei calde până la restaurant cu meniu extins' },
              { icon: '🛏', bg: '#9b332822', name: 'Camere', label: 'De la dormitoare comune cu sac de dormit până la camere duble cu lenjerie inclusă' },
              { icon: '✨', bg: '#2d5a3d22', name: 'Curățenie', label: 'Starea generală de întreținere, ventilație și mentenanță curentă' },
              { icon: '⭐', bg: '#c8820a22', name: 'Google', label: 'Nota medie din Google Maps ca factor de validare externă' },
            ].map(s => (
              <div key={s.name} className={styles['scor-card']}>
                <div className={styles['scor-card-icon']} style={{ background: s.bg }}>{s.icon}</div>
                <div className={styles['scor-card-name']}>{s.name}</div>
                <div className={styles['scor-card-weight']}>1–5</div>
                <div className={styles['scor-card-label']}>{s.label}</div>
              </div>
            ))}
          </div>
          <div className={styles['scor-formula']}>
            <strong>Nota finală</strong> = (Toalete + Priveliște + Mâncare + Camere + Curățenie + Google) ÷ 6
            <br />
            <span style={{ fontSize: 11, color: '#6a6560' }}>
              Dificultatea accesului (1–5) este afișată informativ și nu modifică scorul final.
            </span>
          </div>
        </div>
      </section>

      <section className={`${styles['tabel-section']} ${styles.section}`}>
        <div className={styles.container}>
          <div className={styles['section-label']}>Clasament complet</div>
          <h2 className={styles['section-title']}>
            Toate cele <em>30 de cabane</em>
          </h2>
          <p style={{ color: 'var(--ink2)', maxWidth: 580, fontWeight: 300, marginBottom: '2rem', fontSize: '1rem', lineHeight: 1.7 }}>
            Filtrează după zonă, disponibilitate sau acceptare card. Sortează după orice
            criteriu.
          </p>
          <div className={styles.cw}>
            <div className={styles['cb-stats']}>
              <div className={styles['cb-stat']}>
                <div className={styles['cb-stat-label']}>Cabane</div>
                <div className={styles['cb-stat-val']}>{filtered.length}</div>
              </div>
              <div className={styles['cb-stat']}>
                <div className={styles['cb-stat-label']}>Notă medie</div>
                <div className={styles['cb-stat-val']}>{avg}</div>
              </div>
              <div className={styles['cb-stat']}>
                <div className={styles['cb-stat-label']}>Acceptă card</div>
                <div className={styles['cb-stat-val']}>{cardCount}</div>
              </div>
              <div className={styles['cb-stat']}>
                <div className={styles['cb-stat-label']}>Deschise tot anul</div>
                <div className={styles['cb-stat-val']}>{openCount}</div>
              </div>
            </div>
            <div className={styles['cb-controls']}>
              <input
                type="text"
                placeholder="Caută cabană..."
                value={q}
                onChange={e => setQ(e.target.value)}
              />
              <select value={zona} onChange={e => setZona(e.target.value)}>
                <option value="">Toate zonele</option>
                <option>Meridionali</option>
                <option>Orientali</option>
                <option>Occidentali</option>
              </select>
              <select value={open} onChange={e => setOpen(e.target.value)}>
                <option value="">Orice disponibilitate</option>
                <option value="Da">Deschisă tot anul</option>
                <option value="card">Acceptă card</option>
              </select>
              <select value={sort} onChange={e => setSort(e.target.value)}>
                <option value="nota">Nota finală</option>
                <option value="google">Google</option>
                <option value="priveliste">Priveliște</option>
                <option value="mancare">Mâncare</option>
                <option value="curatenie">Curățenie</option>
                <option value="camere">Camere</option>
                <option value="toalete">Toalete</option>
                <option value="dificultate">Dificultate (ușor→greu)</option>
                <option value="numar">Nr. original</option>
              </select>
            </div>
            <div className={styles['cb-wrap']}>
              <table>
                <thead>
                  <tr>
                    <th>Nr.</th><th>Cabană</th><th>Zonă</th><th>Notă</th><th>Toalete</th>
                    <th>Priveliște</th><th>Mâncare</th><th>Camere</th><th>Curățenie</th>
                    <th>Dif.</th><th>Google</th><th>Card</th><th>Deschisă</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={13} className={styles['cb-empty']}>Nicio cabană găsită.</td></tr>
                  ) : (
                    filtered.map(c => (
                      <tr key={c.numar}>
                        <td className={styles['cb-num']}>{c.numar}</td>
                        <td>
                          <div className={styles['cb-name-main']}>{c.name}</div>
                          {c.sub && <div className={styles['cb-name-sub']}>{c.sub}</div>}
                        </td>
                        <td><span className={`${styles.zb} ${zoneClass(c.zona)}`}>{c.zona}</span></td>
                        <td><span className={`${styles['cb-pill']} ${scoreClass(c.nota)}`}>{c.nota.toFixed(2)}</span></td>
                        <td><Stars n={c.toalete} /></td>
                        <td><Stars n={c.priveliste} /></td>
                        <td><Stars n={c.mancare} /></td>
                        <td><Stars n={c.camere} /></td>
                        <td><Stars n={c.curatenie} /></td>
                        <td><span className={`${styles['diff-dot']} ${styles[`diff-${c.dificultate}`]}`}>{c.dificultate}</span></td>
                        <td style={{ fontFamily: 'monospace', fontWeight: 500, fontSize: 12 }}>{c.google.toFixed(1)}</td>
                        <td>{c.card === 'Da' ? <span className={`${styles['cb-badge']} ${styles['bd-yes']}`}>Da</span> : <span className={`${styles['cb-badge']} ${styles['bd-no']}`}>Nu</span>}</td>
                        <td>{openBadge(c.deschisa)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles['carduri-section']} ${styles.section}`}>
        <div className={styles.container}>
          <div className={styles['section-label']}>Prezentare detaliată</div>
          <h2 className={styles['section-title']}>
            Cabană cu <em>cabană</em>
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--ink2)', maxWidth: 640, marginBottom: '3rem', fontWeight: 300, lineHeight: 1.75 }}>
            De la vârfurile sălbatice ale Făgărașului la pădurile dense ale Ceahlăului — fiecare
            cabană are o poveste, un caracter și un tip de drumeț căruia i se potrivește.
          </p>
          <div className={styles['carduri-grid']}>
            {sortedForCards.map((c, i) => {
              const diffPct = ((c.dificultate - 1) / 4 * 100).toFixed(0);
              const diffCol = DIFF_COLORS[c.dificultate - 1] || '#8a8278';
              return (
                <div key={c.numar} className={styles.card}>
                  <div className={styles['card-img']}>
                    {c.foto ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={c.foto} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={c.name} />
                    ) : (
                      <div
                        className={styles['card-img-placeholder']}
                        style={{ background: c.zona === 'Orientali' ? '#e8f2eb' : c.zona === 'Occidentali' ? '#fdf3e0' : '#e8f0f8' }}
                      >
                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                          <path d="M4 40 L16 16 L26 28 L32 20 L44 40 Z" stroke="#1c1814" strokeWidth={2} fill="none" />
                          <circle cx="34" cy="12" r="4" stroke="#1c1814" strokeWidth={2} fill="none" />
                        </svg>
                        <span style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: '.12em', textTransform: 'uppercase', color: '#8a8278', opacity: .5 }}>
                          Foto indisponibil
                        </span>
                      </div>
                    )}
                    <div className={styles['card-rank']}>{i + 1}</div>
                    <div className={styles['card-nota-badge']} style={notaStyle(c.nota)}>{c.nota.toFixed(2)}</div>
                  </div>
                  <div className={styles['card-body']}>
                    <div>
                      <div className={styles['card-name']}>{c.name}</div>
                      {c.sub && <div className={styles['card-sub']}>{c.sub}</div>}
                    </div>
                    <div className={styles['card-badges']}>
                      {zonaBadge(c.zona)}
                      {deschisBadge(c.deschisa)}
                      {cardBadge(c.card)}
                    </div>
                    <p className={styles['card-desc']}>{c.desc || ''}</p>
                    <div className={styles['card-scores']}>
                      <div className={styles['card-score-item']}><div className={styles['card-score-label']}>Priveliște</div><CardStars n={c.priveliste} /></div>
                      <div className={styles['card-score-item']}><div className={styles['card-score-label']}>Mâncare</div><CardStars n={c.mancare} /></div>
                      <div className={styles['card-score-item']}><div className={styles['card-score-label']}>Camere</div><CardStars n={c.camere} /></div>
                      <div className={styles['card-score-item']}><div className={styles['card-score-label']}>Curățenie</div><CardStars n={c.curatenie} /></div>
                      <div className={styles['card-score-item']}><div className={styles['card-score-label']}>Toalete</div><CardStars n={c.toalete} /></div>
                      <div className={styles['card-score-item']}>
                        <div className={styles['card-score-label']}>Google</div>
                        <div style={{ fontFamily: 'monospace', fontSize: 13, fontWeight: 500, color: 'var(--ink)' }}>{c.google.toFixed(1)}</div>
                      </div>
                    </div>
                    <div className={styles['card-diff']}>
                      <span className={styles['card-diff-label']}>Dificultate acces</span>
                      <div className={styles['diff-bar']}>
                        <div className={styles['diff-bar-fill']} style={{ width: `${diffPct}%`, background: diffCol }} />
                      </div>
                      <span style={{ fontFamily: 'monospace', fontSize: 11, fontWeight: 500, color: diffCol }}>{c.dificultate}/5</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className={styles['site-footer']}>
        <div className={styles['footer-logo']}>The Chillin<span>Bear</span></div>
        <p>Datele au fost colectate și evaluate independent · <strong>thechillinbear.com · 2025</strong></p>
        <p style={{ fontSize: 10, opacity: .5 }}>Notele reflectă evaluarea editorială la momentul vizitei. Condițiile pot varia.</p>
      </footer>
    </div>
  );
}
