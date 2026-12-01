// Autentificare admin simplă, cu o singură parolă (ADMIN_PASSWORD), fără
// cont/sesiune în baza de date — suficient pentru un singur moderator.
// Cookie-ul nu ține parola în clar, ci un hash derivat din ea, ca să nu fie
// direct expusă dacă cineva inspectează cookie-urile.
//
// Folosim Web Crypto (global `crypto.subtle`), nu modulul Node `crypto`:
// middleware.ts rulează în Edge Runtime, unde modulul Node nu e disponibil,
// dar Web Crypto există și acolo și în Node 20+ (folosit de server actions).
export const ADMIN_COOKIE = 'da_admin';

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function adminTokenFor(password: string): Promise<string> {
  return sha256Hex(`drumuri-acces-admin:${password}`);
}

export async function isAdminTokenValid(token: string | undefined | null): Promise<boolean> {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw || !token) return false;
  return token === (await adminTokenFor(pw));
}
