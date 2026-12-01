'use client';

import { useMemo, useState } from 'react';
import styles from './avalansa.module.css';
import { SECTIONS, RESULTS, MAX_SCORE } from '@/lib/avalansa/questions';

export default function AvalansaApp() {
  const [active, setActive] = useState<Record<string, boolean>>({});

  const score = useMemo(() => {
    let total = 0;
    for (const section of SECTIONS) {
      for (const q of section.questions) {
        if (active[q.id]) total += q.pts;
      }
    }
    return total;
  }, [active]);

  const result = useMemo(() => {
    return RESULTS.find((r) => score >= r.min && score <= r.max) ?? RESULTS[0];
  }, [score]);

  const pct = Math.min(100, (score / MAX_SCORE) * 100);

  function toggle(id: string) {
    setActive((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function resetAll() {
    setActive({});
  }

  return (
    <div className={styles.page}>
      <header className={styles.siteHeader}>
        <div className={styles['logo-row']}>
          <span className={styles['logo-badge']}>Salvamont România</span>
          <span className={styles['logo-badge']}>ICAR</span>
          <span className={styles['logo-badge']}>Salvamont</span>
        </div>
        <h1>
          Autoevaluator al riscului
          <br />
          local de <em>avalanșă</em>
        </h1>
        <div className={styles['danger-scale']}>
          <div className={styles.ds1}></div>
          <div className={styles.ds2}></div>
          <div className={styles.ds3}></div>
          <div className={styles.ds4}></div>
          <div className={styles.ds5}></div>
        </div>
      </header>

      <div className={styles.intro}>
        <div className={styles['intro-box']}>
          Acest instrument te ajută să evaluezi riscul local de avalanșă pe baza observațiilor
          directe din teren. Nu înlocuiește buletinul avalanșelor și nici judecata unui specialist
          — folosește-l ca pe un ghid suplimentar, nu ca pe un verdict final.
        </div>
      </div>

      <div className={styles.grid}>
        {SECTIONS.map((section) => (
          <div
            key={section.title}
            className={section.full ? `${styles.section} ${styles.full}` : styles.section}
          >
            <div className={styles['section-header']}>
              <span className={styles['section-icon']}>{section.icon}</span>
              <span className={styles['section-title']}>{section.title}</span>
            </div>
            <div className={styles['section-body']}>
              {section.questions.map((q) => (
                <div
                  key={q.id}
                  className={active[q.id] ? `${styles['q-row']} ${styles.active}` : styles['q-row']}
                  onClick={() => toggle(q.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggle(q.id);
                    }
                  }}
                >
                  <span className={styles['q-text']}>{q.text}</span>
                  <span className={styles['q-pts']}>+{q.pts}</span>
                  <span className={styles.toggle}></span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className={styles['score-strip']}>
        <div className={styles['score-card']}>
          <div className={styles['score-num']}>{score}</div>
          <div className={styles['score-info']}>
            <div className={styles['score-sit']}>{result.name}</div>
            <div className={styles['score-sub']}>{result.badge}</div>
          </div>
        </div>
        <div className={styles['score-bar-wrap']}>
          <div className={styles['score-bar-fill']} style={{ width: `${pct}%` }}></div>
        </div>
        <div className={styles['score-range-labels']}>
          <span>0</span>
          <span>7</span>
          <span>22</span>
          <span>55+</span>
        </div>
      </div>

      <div className={styles['result-wrap']}>
        <div className={`${styles['result-card']} ${styles[result.cls]}`}>
          <div className={styles['res-top']}>
            <span className={styles['res-emoji']}>{result.emoji}</span>
            <span className={styles['res-badge']}>{result.badge}</span>
          </div>
          <div className={styles['res-name']}>{result.name}</div>
          <div className={styles['res-desc']}>{result.desc}</div>
          <div className={styles['res-advice']}>
            <strong>Recomandare:</strong> {result.advice}
          </div>
        </div>
      </div>

      <div className={styles['tips-wrap']}>
        <div className={styles['tips-box']}>
          <strong>Reguli de bază de siguranță</strong>
          <ul className={styles['tips-list']}>
            <li>Verifică buletinul de avalanșe înainte de plecare.</li>
            <li>Nu porni singur pe trasee expuse în condiții suspecte sau periculoase.</li>
            <li>Echipează-te întotdeauna cu lopată, sondă și detector ARVA (PIEPS).</li>
            <li>Traversează zonele expuse pe rând, nu toată grupa deodată.</li>
            <li>Urmărește schimbările meteo și de teren pe tot parcursul traseului.</li>
            <li>
              În caz de urgență, sună <strong>0SALVAMONT · 0725 826 668</strong>.
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={`${styles.btn} ${styles['btn-primary']}`}
          onClick={() => window.print()}
        >
          Printează rezultatul
        </button>
        <button
          type="button"
          className={`${styles.btn} ${styles['btn-secondary']}`}
          onClick={resetAll}
        >
          Resetează
        </button>
      </div>

      <footer className={styles.siteFooter}>
        <p>
          Instrument educativ realizat după metodologia lui Ion Sănduloiu, șef Serviciu Salvamont
          Argeș. Nu înlocuiește pregătirea profesională și judecata unui specialist.
        </p>
        <p>
          <a href="https://salvamontromania.ro" target="_blank" rel="noopener noreferrer">
            salvamontromania.ro
          </a>
        </p>
      </footer>
    </div>
  );
}
