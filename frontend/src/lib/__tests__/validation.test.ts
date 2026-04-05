import { describe, expect, it } from 'vitest';

import { stakeRequestSchema, validate } from '../validation';

describe('validate', () => {
  it('returns parsed stake request payloads when the data is valid', () => {
    expect(validate(stakeRequestSchema, { amount: '12.5', lockPeriod: 30 })).toEqual({
      amount: '12.5',
      lockPeriod: 30,
    });
  });

  it('includes the invalid field path when stake request validation fails', () => {
    expect(() => validate(stakeRequestSchema, { amount: '12.5', lockPeriod: 400 })).toThrow(
      /Validation failed: lockPeriod:/
    );
  });
});
