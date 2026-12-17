import { describe, expect, it } from 'vitest';
import { nextRotation, SECTOR_ANGLE } from '../wheel';

describe('arrêt de la roue', () => {
  const setup = (current = 0) => ({ current });

  it.each([0, 1, 2])('place le centre du secteur %s sous le repère du haut', sector => {
    const { current } = setup();
    const rotation = nextRotation(current, sector);
    expect((rotation + (sector + 0.5) * SECTOR_ANGLE) % 360).toBe(0);
    expect(rotation - current).toBeGreaterThanOrEqual(1800);
  });

  it('reste cohérent après de nombreux tours et répétitions du même thème', () => {
    let { current } = setup();
    for (const sector of [0, 2, 1, 1, 0, 2, 2, 0, 1]) {
      const next = nextRotation(current, sector);
      expect((next + (sector + 0.5) * SECTOR_ANGLE) % 360).toBe(0);
      expect(next).toBeGreaterThan(current);
      current = next;
    }
  });

  it.each([-1, 3, 1.2])('refuse le secteur invalide %s', sector => {
    expect(() => nextRotation(0, sector)).toThrow(RangeError);
  });
});
