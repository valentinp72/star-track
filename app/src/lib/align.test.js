import { describe, expect, it } from 'vitest';
import { candidates, MAX_ALT, MIN_ALT, whereToLook } from './align.js';
import { separation } from './sky.js';

const site = { lat: 45, lon: 5, elev: 0 };
const utc = Date.UTC(2026, 10, 21, 21, 0, 0);

describe('alignment stars', () => {
  it('suggests bright stars at a useful altitude', () => {
    const c = candidates(utc, site).filter((x) => !x.rough);
    expect(c.length).toBeGreaterThan(5);
    for (const x of c) {
      expect(x.alt).toBeGreaterThanOrEqual(MIN_ALT);
      expect(x.alt).toBeLessThanOrEqual(MAX_ALT);
      expect(x.mag).toBeLessThanOrEqual(2.2);
    }
  });

  it('then prefers stars far from the ones used', () => {
    const first = candidates(utc, site)[0];
    const next = candidates(utc, site, [{ ra: first.ra, dec: first.dec, name: first.o.title }]);
    expect(next.find((x) => x.o.key === first.o.key)).toBeUndefined(); // within 10°: would replace it
    expect(next[0].minSep).toBeGreaterThan(60);
    expect(next[0].altDiff).toBeGreaterThan(10); // at another height, for the altitude index
    expect(separation(next[0].ra, next[0].dec, first.ra, first.dec)).toBeCloseTo(next[0].minSep, 6);
  });

  it('offers the Moon, after the stars', () => {
    const moons = candidates(utc, site).filter((x) => x.o.body === 'Moon');
    expect(moons.length).toBe(1);
    expect(moons[0].rough).toBe(true);
    expect(candidates(utc, site).at(-1).o.body).toBe('Moon');
    // Down at 21:00 UTC on 2026-12-09 (new Moon): not offered.
    expect(candidates(Date.UTC(2026, 11, 9, 21), site).some((x) => x.o.body === 'Moon')).toBe(false);
  });

  it('says where to look', () => {
    expect(whereToLook(32.4, 112)).toBe('32° up, toward ESE');
    expect(whereToLook(10, 359)).toBe('10° up, toward N');
  });
});
