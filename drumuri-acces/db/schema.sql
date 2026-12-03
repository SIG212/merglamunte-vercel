-- Starea drumurilor de munte — schema Neon Postgres
-- Catalog curat (gen AllTrails), nu forum: adminul creează masive/drumuri,
-- userii doar reacționează (like/comentariu/poză/verificare) sau propun
-- un drum lipsă (propuneri_drumuri, aprobat manual înainte de a deveni real).

create table if not exists masive (
  id serial primary key,
  slug text unique not null,
  nume text not null,
  regiune text not null
);

create table if not exists drumuri (
  id serial primary key,
  masiv_id integer not null references masive(id) on delete cascade,
  slug text not null,
  nume_start text not null,
  nume_final text not null,
  durata_text text,                 -- text liber afișat, ex. "~1h 30min" sau "—"
  dificultate smallint not null check (dificultate in (1, 2, 3)),
  accesibil_iarna boolean not null default false,
  activ boolean not null default true,
  seo_title text,                   -- override manual din admin pentru <title>; NULL = generat automat
  seo_description text,             -- override manual din admin pentru meta description; NULL = generat automat
  created_at timestamptz not null default now(),
  unique (masiv_id, slug)
);

create table if not exists poze (
  id serial primary key,
  drum_id integer not null references drumuri(id) on delete cascade,
  url text not null,
  sursa text not null check (sursa in ('admin', 'user')),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists likes (
  id serial primary key,
  drum_id integer not null references drumuri(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists comentarii (
  id serial primary key,
  drum_id integer not null references drumuri(id) on delete cascade,
  text text not null,
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists propuneri_drumuri (
  id serial primary key,
  masiv_id integer references masive(id) on delete set null,
  nume_propus text not null,
  punct_start text,
  punct_final text,
  descriere text,
  contact text,                     -- opțional, pentru follow-up
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

-- Raport structurat "Am fost recent pe acolo" — strat separat de
-- prospețime, NU modifică clasificarea oficială (dificultate/iarnă),
-- doar arată cât de recent a confirmat cineva starea drumului.
create table if not exists verificari_drum (
  id serial primary key,
  drum_id integer not null references drumuri(id) on delete cascade,
  data_parcurgere date not null,
  vehicul text not null check (vehicul in ('normala', 'garda', '4x4')),
  rezultat text not null check (rezultat in ('ok', 'atentie', 'esuat')),
  comentariu text,                  -- opțional, scurt (ex. "pod căzut la km 3")
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_drumuri_masiv on drumuri(masiv_id);
create index if not exists idx_poze_drum on poze(drum_id) where approved;
create index if not exists idx_comentarii_drum on comentarii(drum_id) where approved;
create index if not exists idx_verificari_drum on verificari_drum(drum_id, data_parcurgere desc) where approved;
create index if not exists idx_likes_drum on likes(drum_id);
