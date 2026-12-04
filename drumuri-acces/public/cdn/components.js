/* ============================================
   merglamunte.ro — Shared Web Components
   cdn.merglamunte.ro/components.js
   ============================================ */

/* ---- <mlm-header> ---- */
class MlmHeader extends HTMLElement {
  constructor() {
    super();
    this._open = false;
  }

  connectedCallback() {
    this._loadKofi();
    this.render();
    this._bindEvents();
    this._setActiveLink();
  }

  _loadKofi() {
    if (document.getElementById('mlm-kofi-script')) return;
    const s = document.createElement('script');
    s.id = 'mlm-kofi-script';
    s.src = 'https://storage.ko-fi.com/cdn/scripts/overlay-widget.js';
    s.onload = () => {
      if (window.kofiWidgetOverlay) {
        window.kofiWidgetOverlay.draw('merglamunte', {
          'type': 'floating-chat',
          'floating-chat.donateButton.text': 'O cafea cinste',
          'floating-chat.donateButton.background-color': '#059669',
          'floating-chat.donateButton.text-color': '#fff'
        });
      }
    };
    document.head.appendChild(s);
  }

  get navLinks() {
    return [
      { href: 'https://merglamunte.ro/trasee', label: 'Trasee', icon: '⛰️' },
      { href: 'https://merglamunte.ro/meteo', label: 'Meteo', icon: '🌤️' },
      { href: 'https://merglamunte.ro/cabane', label: 'Cabane', icon: '🏠' },
      { href: 'https://merglamunte.ro/drumuri', label: 'Drumuri', icon: '🚗' },
      { href: 'https://merglamunte.ro/avalansa', label: 'Avalanșă', icon: '❄️' },
    ];
  }

  render() {
    // --- Global styles (drawer lives in body, not in component) ---
    if (!document.getElementById('mlm-global-styles')) {
      const s = document.createElement('style');
      s.id = 'mlm-global-styles';
      s.textContent = `
        body.mlm-menu-open { overflow: hidden; }

        #mlm-drawer-portal {
          position: fixed;
          top: 64px;
          left: 0; right: 0; bottom: 0;
          z-index: 300;
          pointer-events: none;
        }
        #mlm-drawer-portal.is-open { pointer-events: all; }

        .mlm-drawer-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.2);
          opacity: 0;
          transition: opacity 0.2s ease;
        }
        #mlm-drawer-portal.is-open .mlm-drawer-overlay { opacity: 1; }

        .mlm-drawer-panel {
          position: absolute;
          top: 0; left: 0; right: 0;
          background: #ffffff;
          border-bottom: 1px solid #e4e4e7;
          padding: 0.75rem 1rem 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.125rem;
          transform: translateY(-8px);
          opacity: 0;
          transition: transform 0.22s cubic-bezier(0.165,0.84,0.44,1), opacity 0.18s ease;
        }
        #mlm-drawer-portal.is-open .mlm-drawer-panel {
          transform: translateY(0);
          opacity: 1;
        }

        .mlm-drawer-link {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.875rem 0.875rem;
          border-radius: 0.875rem;
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          font-size: 1rem;
          color: #0f172a;
          text-decoration: none;
          -webkit-tap-highlight-color: transparent;
          transition: background 0.12s ease;
        }
        .mlm-drawer-link:active { background: #e4e4e7; }
        .mlm-drawer-link:hover  { background: #f4f4f5; }
        .mlm-drawer-link.active { background: #059669; color: #fff; }

        .mlm-drawer-icon {
          font-size: 1.25rem;
          line-height: 1;
          width: 1.75rem;
          text-align: center;
        }

        /* Ko-fi button — shared */
        .mlm-kofi-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.375rem;
          padding: 0.4rem 0.875rem;
          border-radius: 999px;
          background: #fff7ed;
          border: 1.5px solid #fed7aa;
          color: #c2410c;
          font-family: 'Outfit', sans-serif;
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.02em;
          cursor: pointer;
          white-space: nowrap;
          -webkit-tap-highlight-color: transparent;
          transition: background 0.15s, border-color 0.15s, transform 0.15s;
        }
        .mlm-kofi-btn:hover { background: #ffedd5; border-color: #fb923c; transform: translateY(-1px); }
        .mlm-kofi-btn:active { transform: scale(0.97); }
        .mlm-kofi-btn svg { width: 13px; height: 13px; flex-shrink: 0; }

        /* Ko-fi in drawer */
        .mlm-drawer-kofi {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.875rem 0.875rem;
          border-radius: 0.875rem;
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          font-size: 1rem;
          color: #c2410c;
          background: #fff7ed;
          border: none;
          cursor: pointer;
          width: 100%;
          text-align: left;
          margin-top: 0.25rem;
          -webkit-tap-highlight-color: transparent;
          transition: background 0.12s;
        }
        .mlm-drawer-kofi:hover, .mlm-drawer-kofi:active { background: #ffedd5; }
      `;
      document.head.appendChild(s);
    }

    // --- Drawer portal (appended to body once) ---
    if (!document.getElementById('mlm-drawer-portal')) {
      const portal = document.createElement('div');
      portal.id = 'mlm-drawer-portal';
      portal.innerHTML = `
        <div class="mlm-drawer-overlay" id="mlm-drawer-overlay"></div>
        <div class="mlm-drawer-panel">
          ${this.navLinks.map(l => `
            <a href="${l.href}" class="mlm-drawer-link" data-href="${l.href}">
              <span class="mlm-drawer-icon">${l.icon}</span>${l.label}
            </a>
          `).join('')}
          <button class="mlm-drawer-kofi" id="mlm-drawer-kofi-btn">
            <span class="mlm-drawer-icon">☕</span>O cafea cinste
          </button>
        </div>
      `;
      document.body.appendChild(portal);
    }

    // --- Header bar HTML ---
    this.innerHTML = `
      <style>
        mlm-header {
          display: block;
          position: sticky;
          top: 0;
          z-index: 200;
          background: rgba(255,255,255,0.92);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(0,0,0,0.07);
        }
        .mlm-hdr {
          max-width: 72rem;
          margin: 0 auto;
          padding: 0 1.25rem;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }
        .mlm-hdr__logo {
          font-family: 'Outfit', sans-serif;
          font-size: 1.1875rem;
          font-weight: 900;
          letter-spacing: -0.02em;
          color: #0f172a;
          text-decoration: none;
          flex-shrink: 0;
          line-height: 1;
        }
        .mlm-hdr__logo em { color: #059669; font-style: normal; }

        .mlm-hdr__brand {
          display: flex;
          align-items: baseline;
          gap: 0.6rem;
          flex-shrink: 0;
          min-width: 0;
        }
        .mlm-hdr__powered {
          display: inline-block;
          font-family: 'Outfit', sans-serif;
          font-size: 0.625rem;
          font-weight: 700;
          letter-spacing: 0.03em;
          color: #a1a1aa;
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.15s;
        }
        .mlm-hdr__powered:hover { color: #059669; }
        /* Pe telefoane înguste arătăm doar "dus-intors.ro" (fără prefixul
           "Powered by ") ca să nu intre în coliziune cu butonul-burger;
           textul complet revine de la 480px în sus. */
        .mlm-hdr__powered-prefix { display: none; }
        @media (min-width: 480px) {
          .mlm-hdr__powered-prefix { display: inline; }
        }

        /* Desktop nav */
        .mlm-hdr__nav {
          display: none;
          list-style: none;
          padding: 0; margin: 0;
        }
        @media (min-width: 768px) {
          .mlm-hdr__nav { display: flex; align-items: center; gap: 0.125rem; }
        }
        .mlm-hdr__nav a {
          display: block;
          font-family: 'Outfit', sans-serif;
          font-size: 0.8125rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: #71717a;
          text-decoration: none;
          padding: 0.5rem 0.875rem;
          border-radius: 999px;
          white-space: nowrap;
          transition: background 0.15s, color 0.15s;
        }
        .mlm-hdr__nav a:hover { background: #f4f4f5; color: #0f172a; }
        .mlm-hdr__nav a.active { background: #059669; color: #fff; }

        /* Burger */
        .mlm-hdr__burger {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px; height: 40px;
          border-radius: 50%;
          border: none;
          background: #f4f4f5;
          cursor: pointer;
          padding: 0;
          flex-shrink: 0;
          -webkit-tap-highlight-color: transparent;
          transition: background 0.15s;
        }
        .mlm-hdr__burger:hover { background: #e4e4e7; }
        @media (min-width: 768px) { .mlm-hdr__burger { display: none; } }

        .mlm-bars {
          display: flex; flex-direction: column; gap: 5px;
          width: 18px; pointer-events: none;
        }
        .mlm-bars span {
          display: block; height: 2px;
          background: #0f172a; border-radius: 2px;
          transition: transform 0.22s ease, opacity 0.22s ease, width 0.22s ease;
          transform-origin: center;
        }
        .mlm-bars span:nth-child(1) { width: 18px; }
        .mlm-bars span:nth-child(2) { width: 12px; }
        .mlm-bars span:nth-child(3) { width: 18px; }

        mlm-header.is-open .mlm-bars span:nth-child(1) { transform: translateY(7px) rotate(45deg); width: 18px; }
        mlm-header.is-open .mlm-bars span:nth-child(2) { opacity: 0; transform: scaleX(0); }
        mlm-header.is-open .mlm-bars span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); width: 18px; }
      </style>

      <div class="mlm-hdr">
        <div class="mlm-hdr__brand">
          <a href="https://merglamunte.ro" class="mlm-hdr__logo">
            merglamunte<em>.ro</em>
          </a>
          <a href="https://dus-intors.ro" target="_blank" rel="noopener" class="mlm-hdr__powered"><span class="mlm-hdr__powered-prefix">Powered by </span>dus-intors.ro</a>
        </div>
        <nav aria-label="Navigație principală">
          <ul class="mlm-hdr__nav">
            ${this.navLinks.map(l => `
              <li><a href="${l.href}" data-href="${l.href}">${l.label}</a></li>
            `).join('')}
          </ul>
        </nav>
        <button class="mlm-hdr__burger" id="mlm-burger-btn"
                aria-label="Deschide meniul" aria-expanded="false">
          <span class="mlm-bars"><span></span><span></span><span></span></span>
        </button>
      </div>
    `;
  }

  _bindEvents() {
    this.querySelector('#mlm-burger-btn')
      ?.addEventListener('click', () => this._toggle());

    document.getElementById('mlm-drawer-overlay')
      ?.addEventListener('click', () => this._close());

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && this._open) this._close();
    });

    document.querySelectorAll('.mlm-drawer-link')
      .forEach(l => l.addEventListener('click', () => this._close()));

    // Ko-fi modal trigger — drawer only
    const openKofi = () => {
      if (window.kofiWidgetOverlay) {
        window.kofiWidgetOverlay.draw('merglamunte', {
          'type': 'floating-chat',
          'floating-chat.donateButton.text': 'O cafea cinste',
          'floating-chat.donateButton.background-color': '#059669',
          'floating-chat.donateButton.text-color': '#fff'
        });
      } else {
        window.open('https://ko-fi.com/merglamunte', '_blank');
      }
    };

    document.getElementById('mlm-drawer-kofi-btn')
      ?.addEventListener('click', () => { this._close(); openKofi(); });
  }

  _setActiveLink() {
    const cur = window.location.href;
    const mark = el => {
      if (el.dataset.href && el.dataset.href !== 'https://merglamunte.ro'
        && cur.startsWith(el.dataset.href)) {
        el.classList.add('active');
      }
    };
    this.querySelectorAll('[data-href]').forEach(mark);
    document.querySelectorAll('.mlm-drawer-link[data-href]').forEach(mark);
  }

  _toggle() { this._open ? this._close() : this._openMenu(); }

  _openMenu() {
    this._open = true;
    this.classList.add('is-open');
    document.getElementById('mlm-drawer-portal')?.classList.add('is-open');
    document.body.classList.add('mlm-menu-open');
    this.querySelector('#mlm-burger-btn')?.setAttribute('aria-expanded', 'true');
  }

  _close() {
    this._open = false;
    this.classList.remove('is-open');
    document.getElementById('mlm-drawer-portal')?.classList.remove('is-open');
    document.body.classList.remove('mlm-menu-open');
    this.querySelector('#mlm-burger-btn')?.setAttribute('aria-expanded', 'false');
  }
}

customElements.define('mlm-header', MlmHeader);


/* ---- <mlm-footer> ---- */
class MlmFooter extends HTMLElement {
  connectedCallback() {
    this._loadTally();
    this.render();
    this._bindKofi();
  }

  _bindKofi() {
    this.querySelector('#mlm-ftr-kofi-btn')?.addEventListener('click', () => {
      if (window.kofiWidgetOverlay) {
        window.kofiWidgetOverlay.draw('merglamunte', {
          'type': 'floating-chat',
          'floating-chat.donateButton.text': 'O cafea cinste',
          'floating-chat.donateButton.background-color': '#059669',
          'floating-chat.donateButton.text-color': '#fff'
        });
      } else {
        window.open('https://ko-fi.com/merglamunte', '_blank');
      }
    });
  }

  _loadTally() {
    if (document.querySelector('script[src*="tally.so"]')) return;
    const s = document.createElement('script');
    s.src = 'https://tally.so/widgets/embed.js';
    s.async = true;
    document.head.appendChild(s);
  }

  render() {
    const year = new Date().getFullYear();
    this.innerHTML = `
      <style>
        mlm-footer { display: block; }

        .mlm-ftr {
          max-width: 72rem;
          margin: 0 auto;
          padding: 2rem 1.25rem 2.5rem;
          border-top: 1px solid #f4f4f5;
        }

        /* Top row: nav links + action buttons */
        .mlm-ftr__top {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
          margin-bottom: 2rem;
        }
        @media (min-width: 768px) {
          .mlm-ftr__top {
            flex-direction: row;
            justify-content: space-between;
            padding: 0 1.75rem;
          }
        }

        .mlm-ftr__links {
          display: flex; gap: 1.75rem;
          list-style: none; padding: 0; margin: 0;
          flex-wrap: wrap; justify-content: center;
        }
        .mlm-ftr__links a {
          font-family: 'Outfit', sans-serif;
          font-size: 0.6875rem; font-weight: 900;
          text-transform: uppercase; letter-spacing: 0.2em;
          color: #18181b; text-decoration: none;
          transition: color 0.15s;
        }
        .mlm-ftr__links a:hover { color: #059669; }

        /* Action buttons row */
        .mlm-ftr__actions {
          display: flex;
          align-items: center;
          gap: 0.625rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        /* Ko-fi button */
        .mlm-btn-kofi {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.45rem 0.875rem;
          border-radius: 999px;
          background: #fff7ed;
          border: 1.5px solid #fed7aa;
          color: #c2410c;
          font-family: 'Outfit', sans-serif;
          font-size: 0.75rem;
          font-weight: 800;
          text-decoration: none;
          letter-spacing: 0.02em;
          transition: background 0.15s, border-color 0.15s, transform 0.15s;
          -webkit-tap-highlight-color: transparent;
          white-space: nowrap;
        }
        .mlm-btn-kofi:hover {
          background: #ffedd5;
          border-color: #fb923c;
          transform: translateY(-1px);
        }
        .mlm-btn-kofi:active { transform: scale(0.97); }
        .mlm-btn-kofi svg {
          width: 14px; height: 14px; flex-shrink: 0;
        }

        /* Bug report button */
        .mlm-btn-bug {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.45rem 0.875rem;
          border-radius: 999px;
          background: transparent;
          border: 1.5px solid #e4e4e7;
          color: #71717a;
          font-family: 'Outfit', sans-serif;
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.02em;
          cursor: pointer;
          transition: background 0.15s, border-color 0.15s, color 0.15s, transform 0.15s;
          -webkit-tap-highlight-color: transparent;
          white-space: nowrap;
        }
        .mlm-btn-bug:hover {
          background: #fef2f2;
          border-color: #fca5a5;
          color: #dc2626;
          transform: translateY(-1px);
        }
        .mlm-btn-bug:active { transform: scale(0.97); }

        /* Bottom row: copyright */
        .mlm-ftr__bottom {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }
        .mlm-ftr__copy {
          font-family: 'Outfit', sans-serif;
          font-size: 0.6875rem; font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.3em;
          color: #d4d4d8;
        }
        .mlm-ftr__powered {
          font-family: 'Outfit', sans-serif;
          font-size: 0.6875rem; font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.15em;
          color: #d4d4d8;
        }
        .mlm-ftr__powered a {
          color: #71717a;
          text-decoration: none;
          transition: color 0.15s;
        }
        .mlm-ftr__powered a:hover { color: #059669; }
      </style>

      <div class="mlm-ftr">
        <div class="mlm-ftr__top">

          <nav aria-label="Footer navigație">
            <ul class="mlm-ftr__links">
              <li><a href="https://merglamunte.ro/trasee">Trasee</a></li>
              <li><a href="https://merglamunte.ro/avalansa">Siguranță</a></li>
              <li><a href="mailto:contact@merglamunte.ro">Contact</a></li>
            </ul>
          </nav>

          <div class="mlm-ftr__actions">
            <button class="mlm-btn-kofi" id="mlm-ftr-kofi-btn" aria-label="Susține pe Ko-fi">
              <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M23.881 8.948c-.773-4.085-4.859-4.593-4.859-4.593H.723c-.604 0-.679.798-.679.798s-.082 7.324-.022 11.822c.164 2.424 2.586 2.672 2.586 2.672s8.267-.023 11.966-.049c2.438-.426 2.683-2.566 2.658-3.734 4.352.24 7.422-2.831 6.649-6.916zm-11.062 3.511c-1.246 1.453-4.011 3.976-4.011 3.976s-.121.119-.31.023c-.076-.057-.108-.09-.108-.09-.443-.441-3.368-3.049-4.034-3.954-.709-.965-1.041-2.7-.091-3.71.951-1.01 3.005-1.086 4.363.407 0 0 1.565-1.782 3.468-.963 1.904.82 1.832 3.011.723 4.311zm6.173.478c-.928.116-1.682.028-1.682.028V7.284h1.77s1.971.551 1.971 2.638c0 1.913-.985 2.667-2.059 3.015z"/>
              </svg>
              O cafea
            </button>

            <button class="mlm-btn-bug"
                    data-tally-open="WOpRxe"
                    data-tally-layout="modal"
                    data-tally-width="560"
                    data-tally-emoji-text="🐛"
                    data-tally-emoji-animation="wave"
                    aria-label="Raportează un bug">
              🐛 Raportează bug
            </button>
          </div>

        </div>

        <div class="mlm-ftr__bottom">
          <p class="mlm-ftr__copy">© ${year} merglamunte.ro</p>
          <p class="mlm-ftr__powered">Powered by <a href="https://dus-intors.ro" target="_blank" rel="noopener">dus-intors.ro</a></p>
        </div>
      </div>
    `;
  }
}

customElements.define('mlm-footer', MlmFooter);