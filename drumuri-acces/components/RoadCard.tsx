import Link from 'next/link';
import type { DrumCuStats } from '@/lib/types';
import { DIFF_LABEL, roadCaption, vehicleInfo, freshnessDayLabel } from '@/lib/vocabular';
import { VehicleIcon } from '@/lib/icons';
import { highlightMatch } from '@/lib/highlight';

export default function RoadCard({ drum, query = '' }: { drum: DrumCuStats; query?: string }) {
  const v = vehicleInfo(drum.dificultate);
  const hasDuration = Boolean(drum.durataText) && drum.durataText !== '—';

  return (
    <Link
      href={`/drumuri-acces/${drum.masivSlug}/${drum.slug}`}
      className="road-card"
      data-diff={drum.dificultate}
    >
      <div className="card-body">
        <div className="card-info">
          <div className="route-name">
            {highlightMatch(drum.numeStart, query)} <span className="sep">→</span>{' '}
            {highlightMatch(drum.numeFinal, query)}
          </div>
          <div className="road-meta">
            <span className={`meta-item meta-vehicle ${v.cls}`}>
              <span className="vehicle-icon-inline">
                <VehicleIcon icon={v.icon} />
              </span>
              {v.label}
            </span>
            {hasDuration && (
              <>
                <span className="meta-dot">·</span>
                <span className="meta-item">
                  <span className="material-symbols-outlined">schedule</span>
                  {drum.durataText}
                </span>
              </>
            )}
            <span className="meta-dot">·</span>
            <span className={`meta-item meta-diff-${drum.dificultate}`}>
              <span className="material-symbols-outlined">bar_chart</span>
              Dificultate {DIFF_LABEL[drum.dificultate]}
            </span>
            <span className="meta-dot">·</span>
            <span className={`meta-item ${drum.accesibilIarna ? 'meta-winter-yes' : ''}`}>
              <span className="material-symbols-outlined">ac_unit</span>
              {drum.accesibilIarna ? 'Posibil iarna' : 'Închis iarna'}
            </span>
          </div>
        </div>
      </div>
      <div className="road-footer">
        <div className="road-note">{roadCaption(drum.dificultate, drum.accesibilIarna)}</div>
        {drum.verif && (
          <div className="road-freshness">
            <span className="material-symbols-outlined">verified</span>
            Confirmat {freshnessDayLabel(drum.verif.daysAgo)}
          </div>
        )}
        <div className="road-engagement">
          <span className={`eng-item ${drum.likes === 0 ? 'zero' : ''}`}>
            <span className="material-symbols-outlined">thumb_up</span>
            {drum.likes}
          </span>
          <span className={`eng-item ${drum.comentarii === 0 ? 'zero' : ''}`}>
            <span className="material-symbols-outlined">mode_comment</span>
            {drum.comentarii}
          </span>
          <span className={`eng-item ${drum.poze === 0 ? 'zero' : ''}`}>
            <span className="material-symbols-outlined">photo_camera</span>
            {drum.poze} {drum.poze === 1 ? 'poză' : 'poze'}
          </span>
        </div>
      </div>
    </Link>
  );
}
