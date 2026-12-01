import { Suspense } from 'react';
import MeteoForecast from './MeteoForecast';

export default function MeteoForecastPage() {
  return (
    <Suspense fallback={null}>
      <MeteoForecast />
    </Suspense>
  );
}
