import { describe, expect, it } from 'vitest';

import { formatSTX } from '../format';

describe('formatSTX', () => {
  it('formats negative balances with a leading minus sign', () => {
    expect(formatSTX(-1_500_000)).toBe('-1.50');
  });
});
