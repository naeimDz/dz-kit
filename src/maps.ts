export interface Coordinates {
  lat: number;
  lng: number;
}

export interface MapsResolveOptions {
  maxHops?: number;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
}

const ALLOWED_MAPS_HOSTS = new Set([
  'maps.app.goo.gl',
  'goo.gl',
  'www.google.com',
  'google.com',
  'maps.google.com',
]);

function isValidLatLng(lat: number, lng: number): boolean {
  return (
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180
  );
}

function assertAllowedMapsUrl(url: URL): URL {
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    (url.port && url.port !== '443')
  ) {
    throw new Error('Disallowed URL scheme or authority');
  }
  if (!ALLOWED_MAPS_HOSTS.has(url.hostname)) {
    throw new Error('Disallowed URL host');
  }
  if (
    (url.hostname === 'www.google.com' ||
      url.hostname === 'google.com' ||
      url.hostname === 'goo.gl') &&
    !url.pathname.startsWith('/maps')
  ) {
    throw new Error('Disallowed Google URL path');
  }
  return url;
}

export function parseRawCoords(text: string): Coordinates | null {
  const match = text
    .trim()
    .match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
  if (!match) return null;

  const lat = Number(match[1]);
  const lng = Number(match[2]);
  return isValidLatLng(lat, lng) ? { lat, lng } : null;
}

export function parseCoordsFromMapsUrl(href: string): Coordinates | null {
  const match =
    href.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/) ||
    href.match(/[?&](?:query|ll|q)=(-?\d+(?:\.\d+)?)(?:,|%2C)(-?\d+(?:\.\d+)?)/) ||
    href.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);

  if (!match) return null;

  const lat = Number(match[1]);
  const lng = Number(match[2]);
  return isValidLatLng(lat, lng) ? { lat, lng } : null;
}

/**
 * Resolves coordinates from raw "lat,lng" strings or Google Maps URLs (including short links).
 * Validates every redirect hop against an HTTPS-only Google Maps allowlist and never reads response bodies.
 */
export async function resolveGoogleMapsCoords(
  input: string,
  options: MapsResolveOptions = {}
): Promise<Coordinates | null> {
  const trimmed = String(input ?? '').trim();
  if (!trimmed) return null;

  const raw = parseRawCoords(trimmed);
  if (raw) return raw;

  let currentUrl: URL;
  try {
    currentUrl = assertAllowedMapsUrl(new URL(trimmed));
  } catch {
    return null;
  }

  const maxHops = options.maxHops ?? 3;
  const timeoutMs = options.timeoutMs ?? 3000;
  const fetchFn = options.fetchImpl ?? fetch;

  for (let hop = 0; hop <= maxHops; hop += 1) {
    const direct = parseCoordsFromMapsUrl(currentUrl.href);
    if (direct) return direct;

    if (hop === maxHops) return null;

    let res: Response;
    try {
      res = await fetchFn(currentUrl.toString(), {
        method: 'GET',
        redirect: 'manual',
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; dz-kit/0.1)',
        },
        signal: AbortSignal.timeout(timeoutMs),
      });
      await res.body?.cancel();
    } catch {
      return null;
    }

    const location = res.headers.get('location');
    if (res.status < 300 || res.status >= 400 || !location) {
      return null;
    }

    try {
      currentUrl = assertAllowedMapsUrl(new URL(location, currentUrl));
    } catch {
      return null;
    }
  }

  return null;
}
