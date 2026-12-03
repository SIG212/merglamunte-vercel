import Link from 'next/link';
import VoteWidget from '@/components/VoteWidget';

export default function HomePage() {
  return (
    <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 p-6 md:p-12 lg:p-16 w-full">
      <section className="md:col-span-8 bento-card bg-emerald-700 p-10 text-white min-h-[350px] flex flex-col justify-between">
        <i className="fa-solid fa-mountain bg-icon" />
        <div className="card-content">
          <p className="text-emerald-300 font-bold text-xs uppercase tracking-[0.15em] mb-3">
            Nu știu unde vreau să merg
          </p>
          <h2 className="text-4xl md:text-5xl font-black leading-none tracking-tight">
            Generator de trasee
          </h2>
          <p className="mt-6 text-emerald-100/70 max-w-sm text-lg font-normal">
            Spui de unde pleci, câte ore vrei să mergi cu mașina, ce dificultate și primești
            sugestii de trasee.
          </p>
        </div>
        <div className="card-content">
          <Link href="/trasee" className="btn-action w-fit px-10 py-4 rounded-2xl font-bold mt-8">
            Găsește trasee
          </Link>
        </div>
      </section>

      <section className="md:col-span-4 bento-card bg-sky-600 p-10 text-white flex flex-col justify-between">
        <i className="fa-solid fa-cloud-sun bg-icon" />
        <div className="card-content">
          <p className="text-sky-200 font-bold text-xs uppercase tracking-[0.15em] mb-3">
            Știu unde vreau să merg
          </p>
          <h2 className="text-3xl font-black leading-tight tracking-tight">Vreme & Echipament</h2>
          <p className="mt-3 text-sky-100/70 text-sm font-medium">
            Analizăm vremea din mai multe surse și îți prezentăm condițiile meteo și lista de
            echipament recomandată.
          </p>
        </div>
        <div className="card-content">
          <Link href="/meteo" className="btn-action w-full py-4 rounded-2xl font-bold mt-8 block">
            Vezi condițiile
          </Link>
        </div>
      </section>

      <section className="md:col-span-5 bento-card bg-zinc-100 border border-zinc-200 p-10 flex flex-col justify-between">
        <i className="fa-solid fa-house-chimney bg-icon text-zinc-900" style={{ opacity: 0.05 }} />
        <div className="card-content">
          <p className="text-zinc-500 font-bold text-xs uppercase tracking-[0.15em] mb-3">
            Vreau să stau la o cabană
          </p>
          <h2 className="text-3xl font-black leading-tight tracking-tight text-zinc-900">
            Analiza cabanelor
          </h2>
          <p className="mt-4 text-zinc-600 text-sm font-medium">
            O listă cu cabanele de munte din Carpați, clasificate în funcție de condițiile pe
            care le oferă.
          </p>
        </div>
        <div className="card-content">
          <Link
            href="/cabane"
            className="bg-zinc-900 text-white w-full py-4 rounded-2xl font-bold mt-8 hover:bg-zinc-700 transition inline-block text-center"
          >
            Vezi cabanele
          </Link>
        </div>
      </section>

      <section className="md:col-span-7 bento-card bg-slate-900 p-10 text-white flex flex-col justify-between">
        <i className="fa-solid fa-snowflake bg-icon" />
        <div className="card-content">
          <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.15em] mb-3">
            Merg iarna pe munte
          </p>
          <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-tight">
            Calculator avalanșă
          </h2>
          <p className="mt-4 text-slate-400 max-w-sm text-lg font-medium">
            Am digitalizat formularul SALVAMONT de calcul individual al riscului de avalanșă.
          </p>
        </div>
        <div className="card-content">
          <Link
            href="/avalansa"
            className="bg-red-600 hover:bg-red-500 text-white px-10 py-4 rounded-2xl font-bold mt-8 w-fit transition shadow-lg shadow-red-900/20 inline-block text-center"
          >
            Evaluează riscul
          </Link>
        </div>
      </section>

      <section className="md:col-span-12 bento-card bg-amber-600 p-10 md:p-16 text-white flex flex-col md:flex-row items-center justify-between gap-10">
        <i className="fa-solid fa-road bg-icon" style={{ opacity: 0.15 }} />
        <div className="card-content flex-1 text-center md:text-left">
          <p className="text-amber-100 font-bold text-xs uppercase tracking-[0.15em] mb-3">
            Vreau să ajung cu mașina
          </p>
          <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-tight">
            Starea drumurilor de acces
          </h2>
          <p className="mt-4 text-amber-100/80 text-lg font-medium max-w-xl">
            Un catalog cu drumurile de acces către poteci și cabane: durată, dificultate pe o
            scară 1–3 și accesibilitate iarna, confirmate de alți membri care au trecut recent pe
            acolo.
          </p>
        </div>
        <div className="card-content">
          <Link
            href="/drumuri"
            className="bg-white text-amber-700 px-10 py-4 rounded-2xl font-bold w-fit transition hover:bg-amber-50 inline-block text-center"
          >
            Vezi drumurile de acces
          </Link>
        </div>
      </section>

      <section className="md:col-span-12 bento-card bg-orange-500 p-10 md:p-16 text-white flex flex-col md:flex-row items-center justify-between gap-10">
        <i className="fa-solid fa-users bg-icon text-white" style={{ opacity: 0.15 }} />
        <div className="card-content flex-1 text-center md:text-left">
          <div className="inline-block bg-black/20 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
            În Lucru
          </div>
          <p className="text-orange-100 font-bold text-xs uppercase tracking-[0.15em] mb-3">
            Nu am cu cine să merg
          </p>
          <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-tight">
            Găsește parteneri
          </h2>
          <p className="mt-4 text-orange-100/80 text-lg font-medium max-w-xl">
            Un web-app în care poți crea activități (drumeție, alergat (prin oraș sau trail),
            ciclism (MTB sau de șosea), schi) și să găsești parteneri de sport. Sau poți
            participa la activități ale ghizilor sau instructorilor.
          </p>
        </div>
        <div className="card-content flex flex-col items-center">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-orange-200">
            Votează ideea
          </p>
          <VoteWidget />
        </div>
      </section>

      <section className="md:col-span-12 bento-card bg-white border-2 border-dashed border-zinc-200 p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10">
        <i className="fa-solid fa-lightbulb bg-icon text-zinc-100" />
        <div className="card-content flex-1 text-center md:text-left">
          <p className="text-zinc-400 font-bold text-xs uppercase tracking-[0.15em] mb-3">
            Vrei ceva ce nu găsești aici?
          </p>
          <h2 className="text-3xl md:text-4xl font-black leading-tight tracking-tight text-zinc-900">
            Propune o idee
          </h2>
          <p className="mt-4 text-zinc-500 text-lg font-medium max-w-2xl">
            Adaugă o sugestie nouă de funcționalitate pe platforma asta și o vom analiza.
          </p>
        </div>
        <div className="card-content w-full md:w-auto">
          <button
            type="button"
            data-tally-open="xXPqxo"
            data-tally-layout="modal"
            data-tally-width="700"
            data-tally-emoji-text="👋"
            data-tally-emoji-animation="wave"
            className="bg-emerald-600 text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-emerald-700 transition shadow-lg shadow-emerald-200 w-full md:w-auto"
          >
            Propune o idee
          </button>
        </div>
      </section>

      <p className="md:col-span-12 text-center text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
        Powered by{' '}
        <a
          href="https://dus-intors.ro"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-500 hover:text-emerald-600 transition"
        >
          dus-intors.ro
        </a>
      </p>
    </main>
  );
}
