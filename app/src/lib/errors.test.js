import { describe, expect, it } from 'vitest';
import { explain } from './errors.js';
import { MountError } from './mount.svelte.js';

describe('explain', () => {
  it('turns refusals into sentences', () => {
    expect(explain(new MountError('not_ready', 'aligned is false: send align_add'))).toMatch(/not aligned/);
    expect(explain(new MountError('estop', 'the E-stop is pressed'))).toMatch(/release it/);
    expect(explain(new MountError('estop', 'the E-stop was pressed: send arm'))).toMatch(/re-armed/);
    expect(
      explain(new MountError('align_mismatch', 'Moon is at 40.0° altitude but the tube reads 12.0°: centre the star, or level the tube and send set_alt_zero')),
    ).toMatch(/^Moon is at 40\.0° altitude but the tube reads 12\.0°\. Check that it is centred.*tube is level now/);
    expect(explain(new MountError('bad_arg', 'points: not in time order'))).toBe('Points: not in time order.');
  });
});
