// Finding an object by eye: where it is from a landmark (the Moon, a bright
// star), and the view of the sky facing it.

import { bodies, stars } from './catalog.js';
import { apparent, bodyMagnitude, horizon } from './sky.js';

const D = Math.PI / 180;
const wrap180 = (d) => ((((d + 180) % 360) + 360) % 360) - 180;

// Bright enough to find without help.
const LANDMARK_MAG = 1.3;
const landmarkStars = stars.filter((s) => s.name && s.mag <= LANDMARK_MAG);
const planets = bodies.filter((b) => b.body !== 'Sun' && b.body !== 'Moon');
const moon = bodies.find((b) => b.body === 'Moon');

// Angle between two alt/az directions, degrees.
export function altazSeparation(alt1, az1, alt2, az2) {
  const c =
    Math.sin(alt1 * D) * Math.sin(alt2 * D) + Math.cos(alt1 * D) * Math.cos(alt2 * D) * Math.cos((az1 - az2) * D);
  return Math.acos(Math.max(-1, Math.min(1, c))) / D;
}

// The landmark to start from: {o, alt, az, sep}, or null. The Moon when it is up
// and not too far, else the nearest bright star or planet. The Moon itself needs none.
export function landmark(obj, pos, utc, site) {
  if (obj.body === 'Moon') return null;
  const at = (o) => {
    const p = apparent(o, utc, site);
    const h = horizon(p.ra, p.dec, utc, site);
    return { o, ...h, sep: altazSeparation(pos.alt, pos.az, h.alt, h.az) };
  };
  // Left and right mean little near the zenith.
  const usable = (c, max) => c.o.key !== obj.key && c.alt > 5 && c.alt < 75 && c.sep < max;
  const m = at(moon);
  if (usable(m, 70)) return m;
  return (
    [...landmarkStars, ...planets.filter((b) => bodyMagnitude(b.body, utc) <= LANDMARK_MAG)]
      .map(at)
      .filter((c) => usable(c, 60))
      .sort((a, b) => a.sep - b.sep)[0] ?? null
  );
}

// An object's name inside a sentence: "the Moon", "Vega".
export const inSentence = (title) => (title === 'Moon' ? 'the Moon' : title);

// "25° left of the Moon, 12° higher". Left and right as measured on the sky,
// higher and lower in altitude.
export function fromLandmark(pos, mark) {
  const name = inSentence(mark.o.title);
  if (mark.sep < 2) return `Right next to ${name}`;
  const side = Math.round(wrap180(pos.az - mark.az) * Math.cos(((pos.alt + mark.alt) / 2) * D));
  const up = Math.round(pos.alt - mark.alt);
  if (Math.abs(side) < 2) return `${Math.abs(up)}° ${up > 0 ? 'above' : 'below'} ${name}`;
  const across = `${Math.abs(side)}° ${side > 0 ? 'right' : 'left'} of ${name}`;
  if (Math.abs(up) < 2) return `${across}, at the same height`;
  return `${across}, ${Math.abs(up)}° ${up > 0 ? 'higher' : 'lower'}`;
}

// The sky as seen facing (alt0, az0): stereographic, x to the right (the way
// the azimuth grows), y up, in units where 1 is 1 radian near the middle.
// null behind the viewer.
export function project(alt, az, alt0, az0) {
  const a = alt * D;
  const a0 = alt0 * D;
  const dz = (az - az0) * D;
  const c = Math.sin(a0) * Math.sin(a) + Math.cos(a0) * Math.cos(a) * Math.cos(dz);
  if (c < -0.5) return null;
  const k = 2 / (1 + c);
  return [k * Math.cos(a) * Math.sin(dz), k * (Math.cos(a0) * Math.sin(a) - Math.sin(a0) * Math.cos(a) * Math.cos(dz))];
}
