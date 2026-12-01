import { Suspense } from 'react';
import MeteoSelection from './MeteoSelection';

export default function MeteoPage() {
  return (
    <Suspense fallback={null}>
      <MeteoSelection />
    </Suspense>
  );
}
