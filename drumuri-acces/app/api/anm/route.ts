// Proxy for ANM (Romanian weather authority) station data — the upstream
// API doesn't send CORS headers, so this runs server-side and the client
// fetches it same-origin. Ported from the old Vite app's edge function
// (api/anm.js); the `runtime: 'edge'` export is dropped since it's
// deprecated and incompatible with Cache Components (Node.js runtime is
// the default here).
const ANM_URL = 'https://www.meteoromania.ro/wp-json/meteoapi/v2/starea-vremii';

export async function GET() {
  try {
    const upstream = await fetch(ANM_URL, {
      headers: {
        Accept: 'application/json',
        'User-Agent': 'Mozilla/5.0 (compatible; merglamunte/1.0)',
      },
    });

    const body = await upstream.text();
    const isJson =
      (upstream.headers.get('content-type') || '').includes('application/json') ||
      body.trim().startsWith('{');

    if (!upstream.ok || !isJson) {
      return new Response(JSON.stringify({ error: 'ANM upstream failed' }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(body, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'ANM proxy failed' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
