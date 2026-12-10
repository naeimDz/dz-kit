import { describe, expect, it } from 'vitest';
import {
  parseCoordsFromMapsUrl,
  parseRawCoords,
  resolveGoogleMapsCoords,
} from '../src/maps';

describe('resolveGoogleMapsCoords (SSRF-hardened)', () => {
  it('parses integer and decimal raw coordinates and checks range bounds', () => {
    expect(parseRawCoords('36.7613609, 2.9907876')).toEqual({
      lat: 36.7613609,
      lng: 2.9907876,
    });
    expect(parseRawCoords('36, 3')).toEqual({ lat: 36, lng: 3 });
    expect(parseRawCoords('91, 2')).toBeNull();
    expect(parseRawCoords('36, 181')).toBeNull();
  });

  it('extracts coordinates from Maps URLs without network calls when embedded', () => {
    expect(
      parseCoordsFromMapsUrl(
        'https://www.google.com/maps/place/Test/@36.7613,2.9907,15z'
      )
    ).toEqual({ lat: 36.7613, lng: 2.9907 });
    expect(
      parseCoordsFromMapsUrl('https://maps.google.com/?q=36.7613,2.9907')
    ).toEqual({ lat: 36.7613, lng: 2.9907 });
  });

  it('rejects SSRF schemes, embedded credentials, non-Maps hosts, and non-/maps paths', async () => {
    let called = false;
    const spyFetch: typeof fetch = async () => {
      called = true;
      return new Response(null, { status: 200 });
    };

    const malicious = [
      'http://127.0.0.1:8080/maps',
      'https://169.254.169.254/latest/meta-data',
      'https://user:pass@maps.app.goo.gl/abc',
      'https://maps.app.goo.gl:8443/abc',
      'https://evil.com/maps?q=36.7,3.0',
      'https://www.google.com/search?q=36.7,3.0',
      'https://goo.gl/other?q=36.7,3.0',
    ];

    for (const url of malicious) {
      expect(await resolveGoogleMapsCoords(url, { fetchImpl: spyFetch })).toBeNull();
    }
    expect(called).toBe(false);
  });

  it('validates every redirect hop and blocks redirects to internal hosts', async () => {
    const ssrfHop: typeof fetch = async () =>
      new Response(null, {
        status: 302,
        headers: { location: 'http://localhost:3000/admin' },
      });

    expect(
      await resolveGoogleMapsCoords('https://maps.app.goo.gl/short', {
        fetchImpl: ssrfHop,
      })
    ).toBeNull();

    let hopCount = 0;
    const infiniteHop: typeof fetch = async () => {
      hopCount += 1;
      return new Response(null, {
        status: 302,
        headers: { location: `https://maps.app.goo.gl/hop${hopCount}` },
      });
    };

    expect(
      await resolveGoogleMapsCoords('https://maps.app.goo.gl/start', {
        maxHops: 2,
        fetchImpl: infiniteHop,
      })
    ).toBeNull();
    expect(hopCount).toBe(2);

    const validHop: typeof fetch = async () =>
      new Response(null, {
        status: 302,
        headers: {
          location: 'https://www.google.com/maps/place/Algiers/@36.7538,3.0588,12z',
        },
      });

    expect(
      await resolveGoogleMapsCoords('https://maps.app.goo.gl/algiers', {
        fetchImpl: validHop,
      })
    ).toEqual({ lat: 36.7538, lng: 3.0588 });
  });
});
