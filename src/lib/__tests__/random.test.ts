import { describe, expect, it, vi } from 'vitest';
import { pickIndex } from '../random';

describe('sélection aléatoire', () => {
  const setup = (random: number) => vi.spyOn(Math, 'random').mockReturnValue(random);

  it.each([0, 0.3, 0.999999])('garde le tirage %s dans la liste', random => {
    setup(random);
    expect(pickIndex(3)).toBe(Math.floor(random * 3));
  });

  it.each([0, 1, 2])('exclut le précédent index %s à chaque borne', previous => {
    const random = setup(0);
    expect(pickIndex(3, previous)).not.toBe(previous);
    random.mockReturnValue(0.999999);
    expect(pickIndex(3, previous)).not.toBe(previous);
    expect(pickIndex(3, previous)).toBeLessThan(3);
  });

  it('accepte une liste à un seul élément', () => {
    setup(0.8);
    expect(pickIndex(1, 0)).toBe(0);
  });

  it.each([0, -1, 1.5, NaN])('refuse la taille invalide %s', length => {
    expect(() => pickIndex(length)).toThrow(RangeError);
  });
});
