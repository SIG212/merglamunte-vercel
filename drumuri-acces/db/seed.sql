-- Date inițiale — aceleași drumuri folosite în prototipul de design.
-- likes/comentarii/verificari minime de test; restul vine real din interacțiuni.

insert into masive (slug, nume, regiune) values
  ('fagaras', 'Munții Făgăraș', 'Transilvania / Oltenia'),
  ('buila', 'Buila-Vânturărița', 'Oltenia'),
  ('retezat', 'Munții Retezat', 'Hunedoara')
on conflict (slug) do nothing;

insert into drumuri (masiv_id, slug, nume_start, nume_final, durata_text, dificultate, accesibil_iarna)
select m.id, d.slug, d.nume_start, d.nume_final, d.durata_text, d.dificultate, d.accesibil_iarna
from (values
  ('fagaras', 'stana-lui-burnei',     'Nucșoara',            'Stana lui Burnei',      '~1h 30min',       2, false),
  ('fagaras', 'valea-vistei',         'Victoria',            'Valea Vistei',          '~45 min',         2, true),
  ('buila',   'poiana-stanisoara',    'Pietreni',             'Poiana Stănișoara',     '30–45 min',       1, false),
  ('buila',   'manastirea-pahomie',   'Olănești',             'Mănăstirea Pahomie',    '~45 min',         1, true),
  ('buila',   'cabana-cheia',         'Mănăstirea Pahomie',   'Cabana Cheia',          '—',               3, false),
  ('retezat', 'poiana-pelegii',       'Clopotiva',            'Poiana Pelegii',        '1h 30 – 1h 45',   2, false),
  ('retezat', 'stana-de-rau',         'Râu Bărbat',           'Stâna de Râu',          '1h 15 – 1h 30',   2, false)
) as d(masiv_slug, slug, nume_start, nume_final, durata_text, dificultate, accesibil_iarna)
join masive m on m.slug = d.masiv_slug
on conflict (masiv_id, slug) do nothing;

-- exemple de verificări aprobate, pentru "Confirmat acum N zile"
insert into verificari_drum (drum_id, data_parcurgere, vehicul, rezultat, comentariu, approved, created_at)
select d.id, current_date - interval '8 days', 'normala', 'ok', null, true, now() - interval '8 days'
from drumuri d where d.slug = 'stana-lui-burnei';

insert into verificari_drum (drum_id, data_parcurgere, vehicul, rezultat, comentariu, approved, created_at)
select d.id, current_date - interval '21 days', 'normala', 'ok', null, true, now() - interval '21 days'
from drumuri d where d.slug = 'poiana-stanisoara';

insert into verificari_drum (drum_id, data_parcurgere, vehicul, rezultat, comentariu, approved, created_at)
select d.id, current_date - interval '5 days', 'garda', 'atentie', null, true, now() - interval '5 days'
from drumuri d where d.slug = 'manastirea-pahomie';

insert into verificari_drum (drum_id, data_parcurgere, vehicul, rezultat, comentariu, approved, created_at)
select d.id, current_date - interval '2 days', '4x4', 'ok', null, true, now() - interval '2 days'
from drumuri d where d.slug = 'cabana-cheia';
