export const SPIN_DURATION = 4200;
export const SECTOR_COUNT = 3;
export const SECTOR_ANGLE = 360 / SECTOR_COUNT;

export function nextRotation(current: number, sector: number): number {
  if (!Number.isFinite(current) || !Number.isInteger(sector) || sector < 0 || sector >= SECTOR_COUNT) {
    throw new RangeError('Rotation ou secteur de roue invalide.');
  }
  // Sectors start at twelve o'clock; their centers must meet the fixed top pointer.
  const target = (360 - (sector + 0.5) * SECTOR_ANGLE) % 360;
  const normalized = ((current % 360) + 360) % 360;
  return current + 5 * 360 + ((target - normalized + 360) % 360);
}
