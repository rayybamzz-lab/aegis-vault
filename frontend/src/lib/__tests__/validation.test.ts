import { describe, expect, it } from 'vitest';

import {
  isValidStacksAddress,
  isValidStxAmount,
  isValidTxId,
  microStxToStx,
  safeValidate,
  stakeFormSchema,
  stakeRequestSchema,
  stxToMicroStx,
  txIdSchema,
  withdrawFormSchema,
  validate,
} from '../validation';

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

describe('safeValidate', () => {
  it('returns a failed result instead of throwing for invalid transaction ids', () => {
    const result = safeValidate(txIdSchema, '0x1234');

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe('Invalid transaction ID format');
    }
  });
});

describe('isValidStacksAddress', () => {
  it('accepts standard testnet Stacks addresses', () => {
    expect(isValidStacksAddress('ST3FKNEZ86RG5RT7SZ5FBRGH85FZNG94ZH1MCGG6N')).toBe(true);
  });

  it('rejects lowercase characters in Stacks addresses', () => {
    expect(isValidStacksAddress('SP3fknez86RG5RT7SZ5FBRGH85FZNG94ZH1MCGG6N')).toBe(false);
  });
});

describe('isValidTxId', () => {
  it('accepts uppercase hexadecimal transaction ids', () => {
    expect(isValidTxId(`0x${'AB'.repeat(32)}`)).toBe(true);
  });

  it('rejects transaction ids that are shorter than 64 hex characters', () => {
    expect(isValidTxId(`0x${'ab'.repeat(31)}`)).toBe(false);
  });
});

describe('isValidStxAmount', () => {
  it('accepts STX strings with up to six decimal places', () => {
    expect(isValidStxAmount('12.123456')).toBe(true);
  });

  it('rejects STX strings with more than six decimal places', () => {
    expect(isValidStxAmount('12.1234567')).toBe(false);
  });
});

describe('microStxToStx', () => {
  it('converts validated micro-STX integers into STX numbers', () => {
    expect(microStxToStx(1_500_000)).toBe(1.5);
  });

  it('rejects negative micro-STX amounts', () => {
    expect(() => microStxToStx(-1)).toThrow();
  });
});

describe('stxToMicroStx', () => {
  it('floors fractional dust smaller than one micro-STX', () => {
    expect(stxToMicroStx(1.2345678)).toBe(1_234_567);
  });

  it('rejects negative STX values provided as strings', () => {
    expect(() => stxToMicroStx('-1.5')).toThrow('Invalid STX amount');
  });
});

describe('stakeFormSchema', () => {
  it('requires users to accept the terms before staking', () => {
    const result = stakeFormSchema.safeParse({
      amount: '10',
      lockPeriod: 30,
      termsAccepted: false,
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe('You must accept the terms');
    }
  });

  it('rejects lock periods shorter than seven days', () => {
    const result = stakeFormSchema.safeParse({
      amount: '10',
      lockPeriod: 6,
      termsAccepted: true,
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe('Minimum lock period is 7 days');
    }
  });
});

describe('withdrawFormSchema', () => {
  it('rejects zero withdrawal amounts', () => {
    const result = withdrawFormSchema.safeParse({
      positionId: 1,
      amount: '0',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe('Amount must be greater than 0');
    }
  });
});
