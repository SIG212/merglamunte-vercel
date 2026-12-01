-- Drumuri noi furnizate de Sig (dec. 2026). Idempotent: rulabil de mai multe
-- ori fără duplicate (on conflict do nothing pe masive.slug și pe
-- drumuri(masiv_id, slug)).
--
-- ATENȚIE la rândul #10 (Râșnov-Glăjărie): am pus masivul Bucegi, dar sursele
-- găsite online nu sunt clare — verifică și corectează dacă nu e corect, cu:
--   update drumuri set masiv_id = (select id from masive where slug = '<masiv-corect>')
--   where slug = 'rasnov-glajerie';
--
-- "Victoria-Valea Vistei" din lista ta nu apare mai jos: există deja în
-- seed.sql sub masivul Făgăraș (slug valea-vistei), deci ar fi fost duplicat.
--
-- durata_text e lăsat NULL peste tot — nu a fost furnizată; poate fi completat
-- ulterior direct în Neon sau printr-un UPDATE.

insert into masive (slug, nume, regiune) values
  ('bucegi',          'Munții Bucegi',    'Prahova / Dâmbovița / Brașov'),
  ('rodnei',          'Munții Rodnei',    'Maramureș / Bistrița-Năsăud'),
  ('tibles',          'Munții Țibleș',    'Maramureș / Bistrița-Năsăud'),
  ('ciucas',          'Munții Ciucaș',    'Prahova / Brașov'),
  ('vladeasa',        'Munții Vlădeasa',  'Cluj / Bihor'),
  ('hasmas',          'Munții Hășmaș',    'Harghita / Neamț'),
  ('piatra-craiului', 'Piatra Craiului',  'Brașov / Argeș'),
  ('gutai',           'Munții Gutâi',     'Maramureș'),
  ('calimani',        'Munții Călimani',  'Suceava / Mureș / Bistrița-Năsăud'),
  ('parang',          'Munții Parâng',    'Gorj / Hunedoara'),
  ('cindrel',         'Munții Cindrel',   'Sibiu')
on conflict (slug) do nothing;

insert into drumuri (masiv_id, slug, nume_start, nume_final, durata_text, dificultate, accesibil_iarna)
select m.id, d.slug, d.nume_start, d.nume_final, d.durata_text, d.dificultate, d.accesibil_iarna
from (values
  ('rodnei',          'sant-pasul-rotunda',             'Șanț',                 'Pasul Rotunda',                       null::text, 2, false),
  ('tibles',          'grosii-tiblesului-arcer',        'Grosii Țibleșului',    'Refugiul Arcer',                      null::text, 2, false),
  ('retezat',         'hobita-stana-de-rau',            'Hobița',               'Stâna de Râu',                        null::text, 2, false),
  ('ciucas',          'cheia-cabana-ciucas',             'Cheia',                'Cabana Ciucaș',                       null::text, 3, true),
  ('vladeasa',        'valea-visagului-cabana-vladeasa', 'Valea Vișagului',      'Cabana Vlădeasa',                     null::text, 2, false),
  ('vladeasa',        'rogojel-cabana-vladeasa',         'Rogojel',              'Cabana Vlădeasa',                     null::text, 2, false),
  ('hasmas',          'bicazu-ardelean-poiana-stanile',  'Bicazu Ardelean',      'Poiana Stânile',                      null::text, 3, true),
  ('bucegi',          'bustenii-cabana-diham',           'Bușteni',              'Cabana Diham',                        null::text, 3, false),
  ('fagaras',         'porumbacu-cariera-negoiu',        'Porumbacu de Sus',     'Cariera de piatră Negoiu',            null::text, 2, false),
  ('bucegi',          'rasnov-glajerie',                 'Râșnov',               'Glăjărie',                            null::text, 2, true),
  ('parang',          'petrosani-statiunea-parang',      'Petroșani',            'Stațiunea Parâng',                    null::text, 1, true),
  ('parang',          'cabana-groapa-seaca-cascada',     'Cabana Groapa Seacă',  'Cascada Groapa Seacă',                null::text, 2, false),
  ('retezat',         'campul-lui-neag-valea-buta',      'Câmpu lui Neag',       'Valea Buta',                          null::text, 2, false),
  ('piatra-craiului', 'zarnesti-botorog-magura',         'Zărnești',             'Măgura (prin Fântâna lui Botorog)',   null::text, 2, true),
  ('piatra-craiului', 'magura-pestera',                  'Măgura',               'Peștera',                             null::text, 3, false),
  ('gutai',           'simon-valea-simon-gutai',         'Șimon',                'Valea Șimon (spre Guțâi)',            null::text, 1, true),
  ('calimani',        'gura-haitii-cariera-sulf',        'Gura Haitii',          'Cariera de sulf Călimani',            null::text, 1, false),
  ('vladeasa',        'ic-ponor-padis',                  'Ic Ponor',             'Padiș',                               null::text, 1, false),
  ('vladeasa',        'padis-cetatile-radesei',          'Padiș',                'Cetățile Rădesei',                   null::text, 1, false),
  ('fagaras',         'sambata-de-sus-valea-sambetei',   'Sâmbăta de Sus',       'Valea Sâmbetei',                      null::text, 1, false),
  ('cindrel',         'paltinis-poiana-gaujoara',        'Păltiniș',             'Poiana Găujoara',                     null::text, 1, true),
  ('bucegi',          'cota-1400-piatra-arsa',           'Cota 1400',            'Piatra Arsă',                         null::text, 1, false)
) as d(masiv_slug, slug, nume_start, nume_final, durata_text, dificultate, accesibil_iarna)
join masive m on m.slug = d.masiv_slug
on conflict (masiv_id, slug) do nothing;
