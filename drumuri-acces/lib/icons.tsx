// Iconițe Tabler Icons (MIT, tabler.io/icons) — ti-car / ti-car-suv,
// inline ca SVG, folosite pentru vocabularul standard vehicul recomandat.
import type { SVGProps } from 'react';

export function CarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
      <path d="M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
      <path d="M5 17h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5" />
    </svg>
  );
}

export function CarSuvIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M5 17a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
      <path d="M16 17a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
      <path d="M5 9l2 -4h7.438a2 2 0 0 1 1.94 1.515l.622 2.485h3a2 2 0 0 1 2 2v3" />
      <path d="M10 9v-4" />
      <path d="M2 7v4" />
      <path d="M22.001 14.001a4.992 4.992 0 0 0 -4.001 -2.001a4.992 4.992 0 0 0 -4 2h-3a4.998 4.998 0 0 0 -8.003 .003" />
      <path d="M5 12v-3h13" />
    </svg>
  );
}

export function VehicleIcon({
  icon,
  className,
}: {
  icon: 'car' | 'car-suv';
  className?: string;
}) {
  return icon === 'car' ? (
    <CarIcon className={className} />
  ) : (
    <CarSuvIcon className={className} />
  );
}
