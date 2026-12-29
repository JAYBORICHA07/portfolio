/**
 * Which side of its point each label goes, so neighbours don't overprint:
 * 1 = right, -1 = left. Works down from the top; a label prefers the side facing
 * away from the middle and swaps if another label within `row` already sits there.
 */
export function labelSides(points: (readonly [x: number, y: number])[], row: number): (1 | -1)[] {
  const middle = points.reduce((sum, [x]) => sum + x, 0) / points.length;
  const lowest = { [-1]: -Infinity, [1]: -Infinity };
  const sides: (1 | -1)[] = [];
  points
    .map(([x, y], i) => ({ x, y, i }))
    .sort((a, b) => a.y - b.y || b.x - a.x)
    .forEach(({ x, y, i }) => {
      const out = x >= middle ? 1 : -1;
      const other = -out as 1 | -1;
      const side = y - lowest[out] >= row || lowest[out] <= lowest[other] ? out : other;
      lowest[side] = y;
      sides[i] = side;
    });
  return sides;
}
