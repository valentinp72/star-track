import { describe, expect, it } from 'vitest';
import { altazSeparation, fromLandmark, landmark, project } from './find.js';
import { bodies } from './catalog.js';
import { apparent, horizon } from './sky.js';

const site = { lat: 45, lon: 5, elev: 0 };
const body = (b) => bodies.find((o) => o.body === b);
const at = (o, utc) => {
  const p = apparent(o, utc, site);
  return horizon(p.ra, p.dec, utc, site);
};
const moonAt = (alt, az, pos) => ({ o: body('Moon'), alt, az, sep: altazSeparation(pos.alt, pos.az, alt, az) });

describe('landmarks', () => {
  it('says left, right, higher and lower as seen facing the landmark', () => {
    const say = (alt, az, mAlt, mAz) => fromLandmark({ alt, az }, moonAt(mAlt, mAz, { alt, az }));
    expect(say(20, 150, 20, 180)).toBe('28° left of the Moon, at the same height'); // toward the east, facing south
    expect(say(30, 200, 20, 180)).toBe('18° right of the Moon, 10° higher');
    expect(say(10, 180, 30, 180)).toBe('20° below the Moon');
    expect(say(20, 350, 20, 10)).toBe('19° left of the Moon, at the same height'); // across north
    expect(say(20, 180, 20.5, 180.5)).toBe('Right next to the Moon');
  });

  it('starts from the Moon when it is up, else from a bright star', () => {
    // Jupiter and the Moon are both up at 02:00 UTC on 2026-12-27.
    const night = Date.UTC(2026, 11, 27, 2, 0, 0);
    const jupiter = body('Jupiter');
    expect(landmark(jupiter, at(jupiter, night), night, site).o.body).toBe('Moon');
    // New Moon (2026-12-09): the Moon is down at 02:00.
    const dark = Date.UTC(2026, 11, 9, 2, 0, 0);
    const mark = landmark(jupiter, at(jupiter, dark), dark, site);
    expect(mark.o.body).not.toBe('Moon');
    expect(mark.o.key).not.toBe(jupiter.key);
    expect(mark.sep).toBeLessThan(60);
    expect(landmark(body('Moon'), at(body('Moon'), night), night, site)).toBeNull();
  });
});

describe('project', () => {
  it('puts the facing direction in the middle, larger azimuths right, higher up', () => {
    const near = (v, x, y) => {
      expect(v[0]).toBeCloseTo(x, 6);
      expect(v[1]).toBeCloseTo(y, 6);
    };
    near(project(30, 100, 30, 100), 0, 0);
    expect(project(30, 110, 30, 100)[0]).toBeGreaterThan(0);
    expect(project(40, 100, 30, 100)[1]).toBeGreaterThan(0);
    near(project(0, 90, 0, 0), 2, 0); // 90° away: 2 tan(45°)
    expect(project(0, 180, 0, 0)).toBeNull();
  });
});
