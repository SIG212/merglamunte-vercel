-- Permite suprascrierea manuală a titlului/descrierii SEO per drum, din admin,
-- în loc de titlul generat automat ("Start → Final | Masiv | MergLaMunte").
-- Idempotent: add column if not exists.
--
-- Când seo_title / seo_description sunt NULL (implicit), pagina folosește
-- titlul/descrierea generate automat ca până acum — nimic nu se schimbă
-- pentru drumurile neconfigurate manual.

alter table drumuri add column if not exists seo_title text;
alter table drumuri add column if not exists seo_description text;
