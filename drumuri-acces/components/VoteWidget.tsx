'use client';

import { useState } from 'react';

/**
 * TODO: the original cPanel site persisted votes via vote_handler.php.
 * There's no PHP runtime on Vercel, so for now this is local-only
 * (resets on reload, not shared across visitors). Needs a real
 * backend (e.g. a small Neon table + Server Action) to persist votes.
 */
export default function VoteWidget() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex items-center gap-8 bg-black/10 px-8 py-6 rounded-[2.5rem] border border-white/20 shadow-inner">
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        className="text-orange-200/50 hover:text-white transition-all text-3xl"
        aria-label="Votează în favoarea ideii"
      >
        <i className="fa-solid fa-arrow-up" />
      </button>
      <span className="font-black text-5xl tabular-nums min-w-[1.2em] text-center">{count}</span>
      <button
        type="button"
        onClick={() => setCount((c) => c - 1)}
        className="text-orange-200/50 hover:text-black transition-all text-3xl"
        aria-label="Votează împotriva ideii"
      >
        <i className="fa-solid fa-arrow-down" />
      </button>
    </div>
  );
}
