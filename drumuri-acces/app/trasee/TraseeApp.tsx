'use client';

import { useEffect } from 'react';

export default function TraseeApp() {
  useEffect(() => {
    // Ported near-verbatim from the original trasee/index.html vanilla JS.
    // Kept imperative/DOM-based on purpose: this page's logic (autocomplete,
    // batched OSRM distance lookups, localStorage caching) isn't React state,
    // it's a one-shot tool bolted onto static markup — rewriting it as React
    // state would be a much bigger, riskier change for no functional gain.
    const JSON_URL = '/trasee.json';
    const OSRM = 'https://router.project-osrm.org/table/v1/driving';
    const BATCH = 200;
    const LS_KEY = 'mlm_dist_cache';

    let TRASEE: any[] = [];
    let userLat: number | null = null;
    let userLng: number | null = null;
    let distCache: Record<string, Record<string, number | null>> = {};
    try {
      const s = localStorage.getItem(LS_KEY);
      if (s) distCache = JSON.parse(s);
    } catch {}

    const BLOG: Record<string, string> = {
      bloguldecalatorii: 'Blogul de Călătorii',
      thechillinbear: 'TheChillinBear',
      chitaracalatoare: 'Chitara Călătoare',
      jurnaldedrumetii: 'Jurnal de Drumeții',
      suspemunte: 'SusPeMunte',
    };
    const CARD_ICON: Record<string, string> = { usor: 'fa-person-hiking', mediu: 'fa-mountain-sun', greu: 'fa-mountain' };

    function fmtTime(s: number | null) {
      if (s == null) return '—';
      const h = Math.floor(s / 3600), m = Math.round((s % 3600) / 60);
      if (h === 0) return m + ' min';
      return m > 0 ? `${h}h ${m}min` : `${h}h`;
    }
    function badge(dif: string) {
      if (!dif || dif === 'null') return '';
      const cls: Record<string, string> = { usor: 'trasee-b-usor', mediu: 'trasee-b-mediu', greu: 'trasee-b-greu' };
      const lbl: Record<string, string> = { usor: 'ușor', mediu: 'mediu', greu: 'greu' };
      return `<span class="trasee-badge ${cls[dif] || ''}">${lbl[dif] || dif}</span>`;
    }

    function renderCard(t: any, secs: number | null) {
      const img = t.poza_url ? `<img src="${t.poza_url}" loading="lazy" onerror="this.style.display='none'">` : '';
      const icon = CARD_ICON[t.dificultate] || 'fa-tree';
      const durata = t.durata_h != null ? t.durata_h + 'h' : '—';
      const dist = t.distanta_km != null ? t.distanta_km + ' km' : '—';
      const deniv = t.elevatie_pozitiva_m != null ? '+' + t.elevatie_pozitiva_m + 'm' : (t.denivelare_m != null ? t.denivelare_m + 'm' : '—');
      const blogNume = BLOG[t.sursa_blog] || t.sursa_blog || '';
      return `<div class="trasee-trail-card">
    <div class="trasee-card-img">
      ${img}
      <div class="trasee-card-watermark"><i class="fa-solid ${icon}"></i></div>
      <div style="position:absolute;top:10px;right:10px;display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end;">${badge(t.dificultate)}</div>
      ${t.localitate_start ? `<div style="position:absolute;bottom:10px;left:10px;background:rgba(15,23,42,0.75);color:#e2e8f0;font-size:9px;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;padding:3px 9px;border-radius:999px;backdrop-filter:blur(6px);">${t.localitate_start}</div>` : ''}
    </div>
    <div style="padding:1rem 1.1rem;flex:1;display:flex;flex-direction:column;">
      <div style="font-size:14px;font-weight:700;line-height:1.35;color:#0f172a;margin-bottom:6px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${t.nume || '(fără titlu)'}</div>
      <div style="margin-bottom:10px;">${blogNume ? `<span style="background:#f4f4f5;border-radius:999px;padding:2px 8px;font-size:9px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;color:#94a3b8;">${blogNume}</span>` : ''}</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:10px;">
        <div class="trasee-stat-chip"><span style="font-size:12px;font-weight:700;color:#0f172a;display:block;">${durata}</span><span style="font-size:8px;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;color:#94a3b8;display:block;margin-top:2px;">durată</span></div>
        <div class="trasee-stat-chip"><span style="font-size:12px;font-weight:700;color:#0f172a;display:block;">${dist}</span><span style="font-size:8px;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;color:#94a3b8;display:block;margin-top:2px;">dist.</span></div>
        <div class="trasee-stat-chip"><span style="font-size:12px;font-weight:700;color:#0f172a;display:block;">${deniv}</span><span style="font-size:8px;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;color:#94a3b8;display:block;margin-top:2px;">D+</span></div>
        <div class="trasee-stat-chip"><span style="font-size:12px;font-weight:700;color:#059669;display:block;">${fmtTime(secs)}</span><span style="font-size:8px;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;color:#94a3b8;display:block;margin-top:2px;">mașină</span></div>
      </div>
      <div style="margin-top:auto;padding-top:10px;border-top:1.5px solid #f4f4f5;display:flex;align-items:center;justify-content:space-between;">
        <div style="font-size:11px;font-weight:500;color:#475569;display:flex;align-items:center;gap:5px;">
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><rect x="1" y="5" width="11" height="6" rx="1.5" stroke="currentColor" stroke-width="1.2"/><path d="M3 5V4a3.5 3.5 0 017 0v1" stroke="currentColor" stroke-width="1.2"/><circle cx="3.5" cy="9" r="1" fill="currentColor"/><circle cx="9.5" cy="9" r="1" fill="currentColor"/></svg>
          ${fmtTime(secs)} cu mașina
        </div>
        <a href="${t.sursa_url}" target="_blank" rel="noopener" style="font-size:11px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;color:#059669;text-decoration:none;display:flex;align-items:center;gap:4px;">
          Articol <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 8L8 2M8 2H4M8 2v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        </a>
      </div>
    </div>
  </div>`;
    }

    async function calcOSRM(origin: { lat: number; lng: number }, destinations: { key: string; lat: number; lng: number }[]) {
      const results: Record<string, number | null> = {};
      for (let i = 0; i < destinations.length; i += BATCH) {
        const batch = destinations.slice(i, i + BATCH);
        const coordStr = [`${origin.lng.toFixed(6)},${origin.lat.toFixed(6)}`, ...batch.map(d => `${d.lng.toFixed(6)},${d.lat.toFixed(6)}`)].join(';');
        const destIdxs = batch.map((_, j) => j + 1).join(';');
        try {
          const res = await fetch(`${OSRM}/${coordStr}?sources=0&destinations=${destIdxs}&annotations=duration`);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.json();
          if (data.code !== 'Ok') throw new Error(data.code);
          batch.forEach((d, j) => { results[d.key] = data.durations[0][j]; });
        } catch (e: any) {
          console.error('OSRM:', e.message);
          batch.forEach(d => { results[d.key] = null; });
        }
        const progSub = document.getElementById('prog-sub');
        if (progSub) progSub.textContent = `${Math.min(i + BATCH, destinations.length)} / ${destinations.length} trasee`;
        await new Promise(r => setTimeout(r, 100));
      }
      return results;
    }

    function dedup(arr: any[]) {
      const seen = new Set();
      return arr.filter(t => {
        const k = (t.sursa_url || '').replace(/#.*$/, '');
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
    }

    function showProgress(show: boolean) {
      const el = document.getElementById('progress');
      if (el) el.style.display = show ? 'block' : 'none';
    }
    function setOutput(html: string) {
      const el = document.getElementById('output');
      if (el) el.innerHTML = html;
    }
    function setStatus(msg: string, type?: 'err' | 'ok') {
      const el = document.getElementById('status-bar');
      if (!el) return;
      el.textContent = msg;
      el.style.color = type === 'err' ? '#fca5a5' : type === 'ok' ? '#6ee7b7' : 'rgba(255,255,255,0.45)';
    }

    async function porneste() {
      if (!userLat || !userLng) {
        // Userul a scris un oraș identic cu unul din listă, dar n-a apăsat
        // explicit pe sugestie (ex. a dat Enter prea devreme sau direct pe
        // "Caută") — încercăm să-l rezolvăm automat înainte să cerem reselectare.
        const resolved = await resolveTypedCity();
        if (!resolved) { setStatus('Alege mai întâi un oraș de plecare.', 'err'); return; }
      }
      // resolveTypedCity() setează userLat/userLng prin closure; TS nu poate
      // deduce asta peste un await, deci recopiem într-o const local
      // nenulă explicit (altfel garda de mai sus e redundantă aici).
      if (userLat == null || userLng == null) { setStatus('Alege mai întâi un oraș de plecare.', 'err'); return; }
      const origin = { lat: userLat, lng: userLng };
      const maxSecs = Number((document.getElementById('sel-timp') as HTMLSelectElement).value);
      const dif = (document.getElementById('sel-dif') as HTMLSelectElement).value;
      const btn = document.getElementById('btn-search') as HTMLButtonElement;
      btn.disabled = true;
      const candidati = dedup(TRASEE)
        .filter(t => { if (!t.lat || !t.lng) return false; if (dif && (t.dificultate || '') !== dif) return false; return true; })
        .map(t => ({ t, key: `${t.lat.toFixed(5)},${t.lng.toFixed(5)}`, lat: t.lat, lng: t.lng }));
      const cacheKey = `${origin.lat.toFixed(4)},${origin.lng.toFixed(4)}`;
      if (!distCache[cacheKey]) distCache[cacheKey] = {};
      const c = distCache[cacheKey];
      const uniqueCoords = [...new Map(candidati.filter(d => c[d.key] === undefined).map(d => [d.key, d])).values()];
      setOutput('');
      const hd0 = document.getElementById('results-hd');
      if (hd0) hd0.style.display = 'none';
      if (uniqueCoords.length > 0) {
        showProgress(true);
        const fresh = await calcOSRM(origin, uniqueCoords);
        Object.assign(c, fresh);
        try { localStorage.setItem(LS_KEY, JSON.stringify(distCache)); } catch {}
        showProgress(false);
      }
      const results = candidati.map(({ t, key }) => ({ t, secs: c[key] })).filter(({ secs }) => secs != null && secs <= maxSecs).sort((a, b) => (a.secs as number) - (b.secs as number));
      btn.disabled = false;
      const hd = document.getElementById('results-hd') as HTMLElement;
      hd.style.display = results.length ? 'flex' : 'none';
      if (!results.length) {
        setOutput(`<div class="text-center py-24"><i class="fa-solid fa-map-location-dot text-7xl text-zinc-200 mb-6 block"></i><p class="text-slate-400 font-medium">Niciun traseu găsit.<br>Încearcă o rază mai mare sau schimbă filtrele.</p></div>`);
        return;
      }
      const countEl = document.getElementById('results-count');
      if (countEl) countEl.innerHTML = `<strong class="text-emerald-600">${results.length}</strong> trasee găsite`;
      setOutput(`<div class="grid gap-5" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">${results.map(({ t, secs }) => renderCard(t, secs)).join('')}</div>`);
    }
    (window as any).porneste = porneste;

    document.getElementById('btn-search')?.addEventListener('click', porneste);

    // Autocomplete
    const inp = document.getElementById('inp-oras') as HTMLInputElement;
    const acList = document.getElementById('ac-list') as HTMLElement;
    let acItems: any[] = [];
    let acIdx = -1;
    let acTimer: ReturnType<typeof setTimeout> | null = null;

    function closeAc() { acList.style.display = 'none'; acList.innerHTML = ''; acIdx = -1; acItems = []; }
    function renderAc(items: any[]) {
      if (!items.length) { closeAc(); return; }
      acItems = items; acIdx = -1;
      acList.innerHTML = items.map((it, i) => `<div data-i="${i}" style="padding:10px 14px;cursor:pointer;border-bottom:1px solid #f4f4f5;transition:background 0.1s;"><div style="font-size:13px;font-weight:700;color:#0f172a">${it.name}</div><div style="font-size:11px;font-weight:500;color:#94a3b8;margin-top:2px">${it.sub}</div></div>`).join('');
      acList.querySelectorAll('[data-i]').forEach(el => {
        el.addEventListener('mouseenter', () => { (el as HTMLElement).style.background = '#f4f4f5'; });
        el.addEventListener('mouseleave', () => { (el as HTMLElement).style.background = ''; });
        el.addEventListener('mousedown', (e) => { e.preventDefault(); selectAc(acItems[+(el as HTMLElement).dataset.i!]); });
      });
      acList.style.display = 'block';
    }
    let lastSelectedName: string | null = null;
    function selectAc(it: any) {
      inp.value = it.name; userLat = it.lat; userLng = it.lng; lastSelectedName = it.name; distCache = {}; closeAc();
      setStatus(`✓ ${it.name} — apasă Caută`, 'ok');
    }
    type CitySuggestion = { name: string; sub: string; lat: number; lng: number };
    async function geocodeCity(q: string): Promise<CitySuggestion[]> {
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=json&limit=5&countrycodes=ro&addressdetails=1&accept-language=ro`, { headers: { 'User-Agent': 'MergLaMunte/1.0' } });
        const data = await res.json();
        return data.filter((d: any) => ['city', 'town', 'village', 'municipality', 'administrative'].includes(d.type) || ['city', 'town', 'village'].includes(d.addresstype)).map((d: any) => ({
          name: d.name || d.display_name.split(',')[0],
          sub: [d.address?.county, 'România'].filter(Boolean).join(', '),
          lat: parseFloat(d.lat),
          lng: parseFloat(d.lon),
        }));
      } catch { return []; }
    }
    async function nominatimSearch(q: string) {
      renderAc(await geocodeCity(q));
    }
    // Rezolvă textul scris de mână ca oraș de plecare, chiar dacă userul n-a
    // apăsat pe o sugestie din listă — util când a scris exact (sau aproape
    // exact) numele unei localități valide și a dat direct Enter/Caută.
    async function resolveTypedCity(): Promise<boolean> {
      const v = inp.value.trim();
      if (v.length < 2) return false;
      const norm = (s: string) => s.trim().toLowerCase();
      // 1. Caută printre sugestiile deja afișate/cunoscute.
      let match = acItems.find(it => norm(it.name) === norm(v));
      // 2. Dacă nu sunt sugestii încărcate (sau userul a scris fără să mai
      //    aștepte autocomplete-ul), facem o căutare proaspătă și căutăm o
      //    potrivire exactă (case-insensitive) în rezultate.
      if (!match) {
        const fresh = await geocodeCity(v);
        match = fresh.find(it => norm(it.name) === norm(v)) || fresh[0];
      }
      if (!match) return false;
      selectAc(match);
      return true;
    }
    const onInput = (e: Event) => {
      if (acTimer) clearTimeout(acTimer);
      const v = (e.target as HTMLInputElement).value.trim();
      // Orice editare invalidează selecția anterioară, în afară de cazul în
      // care textul rămâne identic cu orașul deja ales (ex. focus/blur fără
      // modificare reală).
      if (v.toLowerCase() !== (lastSelectedName || '').toLowerCase()) {
        userLat = null; userLng = null;
      }
      if (v.length < 2) { closeAc(); return; }
      acTimer = setTimeout(() => nominatimSearch(v), 350);
    };
    const onKeydown = (e: KeyboardEvent) => {
      const rows = acList.querySelectorAll('[data-i]');
      if (e.key === 'ArrowDown') {
        e.preventDefault(); acIdx = Math.min(acIdx + 1, rows.length - 1);
        rows.forEach((r, i) => { (r as HTMLElement).style.background = i === acIdx ? '#f4f4f5' : ''; });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault(); acIdx = Math.max(acIdx - 1, 0);
        rows.forEach((r, i) => { (r as HTMLElement).style.background = i === acIdx ? '#f4f4f5' : ''; });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (acIdx >= 0 && acItems[acIdx]) selectAc(acItems[acIdx]);
        else if (acItems.length > 0) selectAc(acItems[0]);
        else porneste();
      } else if (e.key === 'Escape') closeAc();
    };
    const onBlur = () => setTimeout(closeAc, 200);

    inp.addEventListener('input', onInput);
    inp.addEventListener('keydown', onKeydown);
    inp.addEventListener('blur', onBlur);

    fetch(JSON_URL)
      .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then(data => {
        TRASEE = data.trasee || [];
        const cuCoord = TRASEE.filter(t => t.lat && t.lng).length;
        setOutput(`<div class="text-center py-24"><i class="fa-solid fa-mountain-sun text-7xl text-zinc-200 mb-6 block"></i><p class="text-slate-500 font-medium text-base">Introdu un oraș de plecare și apasă <strong class="text-slate-700">Caută</strong>.</p><p class="text-slate-300 text-sm mt-2 font-medium">${TRASEE.length} trasee încărcate &bull; ${cuCoord} cu coordonate</p></div>`);
      })
      .catch(e => setOutput(`<div class="text-center py-24"><i class="fa-solid fa-circle-exclamation text-5xl text-red-200 mb-4 block"></i><p class="text-slate-400 font-medium">Eroare la încărcarea traseelor: ${e.message}</p></div>`));

    return () => {
      document.getElementById('btn-search')?.removeEventListener('click', porneste);
      inp?.removeEventListener('input', onInput);
      inp?.removeEventListener('keydown', onKeydown);
      inp?.removeEventListener('blur', onBlur);
    };
  }, []);

  return (
    <div className="p-6 md:p-12 lg:p-16">
      <div className="max-w-6xl mx-auto mb-12" style={{ marginTop: '3rem' }}>
        <div
          className="relative overflow-hidden rounded-[2.5rem] bg-emerald-700 p-10 md:p-14 text-white"
          style={{ minHeight: 300 }}
        >
          <i
            className="fa-solid fa-mountain"
            style={{
              position: 'absolute',
              right: '-2%',
              bottom: '-10%',
              fontSize: '18rem',
              opacity: 0.09,
              transform: 'rotate(-5deg)',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />

          <div style={{ position: 'relative', zIndex: 10 }}>
            <p className="text-emerald-300 font-bold text-xs uppercase tracking-[0.18em] mb-4">
              Nu știu unde vreau să merg
            </p>
            <h1 className="text-4xl md:text-5xl font-black leading-none tracking-tight mb-3">
              Generator de trasee
            </h1>
            <p className="text-emerald-100/70 max-w-md text-base font-medium mb-8">
              Spui de unde pleci, câte ore vrei să mergi cu mașina și primești trasee potrivite
              pentru tine.
            </p>
          </div>

          <div
            style={{
              position: 'relative',
              zIndex: 10,
              background: 'rgba(255,255,255,0.08)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '1.5rem',
              padding: '1.25rem',
            }}
          >
            <div
              className="trasee-filter-grid"
              style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', gap: 12, alignItems: 'end' }}
            >
              <div className="trasee-fg" style={{ position: 'relative' }}>
                <label>Plecare din</label>
                <input
                  type="text"
                  id="inp-oras"
                  placeholder="Localitatea de plecare"
                  autoComplete="off"
                  spellCheck={false}
                />
                <div
                  id="ac-list"
                  style={{
                    display: 'none',
                    position: 'absolute',
                    top: 'calc(100% + 4px)',
                    left: 0,
                    right: 0,
                    background: '#fff',
                    border: '2px solid #e4e4e7',
                    borderRadius: '1rem',
                    boxShadow: '0 16px 40px rgba(0,0,0,0.14)',
                    zIndex: 999,
                    overflow: 'hidden',
                  }}
                />
              </div>
              <div className="trasee-fg">
                <label>Timp cu mașina</label>
                <select id="sel-timp" defaultValue="7200">
                  <option value="3600">1 oră</option>
                  <option value="7200">2 ore</option>
                  <option value="10800">3 ore</option>
                  <option value="99999">Oriunde</option>
                </select>
              </div>
              <div className="trasee-fg">
                <label>Dificultate</label>
                <select id="sel-dif" defaultValue="">
                  <option value="">Orice</option>
                  <option value="usor">Ușor</option>
                  <option value="mediu">Mediu</option>
                  <option value="greu">Greu</option>
                </select>
              </div>
              <button
                id="btn-search"
                type="button"
                className="bg-white text-emerald-700 font-black text-sm uppercase tracking-wide rounded-xl px-6 hover:bg-emerald-50 transition-all whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ height: 42, letterSpacing: '0.05em' }}
              >
                Caută
              </button>
            </div>
            <div
              id="status-bar"
              className="text-center text-xs font-medium mt-3"
              style={{ minHeight: 16, color: 'rgba(255,255,255,0.45)' }}
            >
              Introdu un oraș și apasă Caută.
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        <div
          id="results-hd"
          className="flex items-baseline gap-2 mb-6"
          style={{ display: 'none' }}
        >
          <div id="results-count" className="text-xl font-black uppercase tracking-tight" />
          <div id="results-note" className="text-xs font-medium text-slate-400" />
        </div>

        <div id="progress" style={{ display: 'none' }} className="text-center py-16">
          <div className="trasee-spinner" />
          <div className="text-sm font-bold uppercase tracking-widest text-slate-700 mb-1">
            Se calculează distanțele...
          </div>
          <div id="prog-sub" className="text-xs font-medium text-slate-400" />
        </div>

        <div id="output">
          <div className="text-center py-24">
            <i className="fa-solid fa-mountain-sun text-7xl text-zinc-200 mb-6 block" />
            <p className="text-slate-400 font-medium">Se încarcă traseele...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
