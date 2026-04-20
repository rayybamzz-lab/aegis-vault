/**
 * @file Application constants for Aegis Vault
 * 
 * Centralized configuration including contract addresses, API endpoints,
 * staking tiers, time constants, and display settings.
 */

// Smart contract addresses for mainnet
export const CONTRACTS = {
  STAKING: 'SP3FKNEZ86RG5RT7SZ5FBRGH85FZNG94ZH1MCGG6N.aegis-staking-v2-15',
  TREASURY: 'SP3FKNEZ86RG5RT7SZ5FBRGH85FZNG94ZH1MCGG6N.aegis-treasury-v2-15',
  TOKEN: 'SP3FKNEZ86RG5RT7SZ5FBRGH85FZNG94ZH1MCGG6N.aegis-token-v2-15',
  WITHDRAWALS: 'SP3FKNEZ86RG5RT7SZ5FBRGH85FZNG94ZH1MCGG6N.aegis-withdrawals-v2-15',
  REWARDS: 'SP3FKNEZ86RG5RT7SZ5FBRGH85FZNG94ZH1MCGG6N.aegis-rewards-v2-15',
} as const;

// Stacks API configuration and endpoints
export const API = {
  STACKS_API: 'https://api.mainnet.hiro.so',
  ACCOUNTS_V2: '/v2/accounts',
  TRANSACTIONS_V1: '/extended/v1/address',
  EXPLORER: 'https://explorer.hiro.so',
} as const;

// Reward tier configuration with multipliers and base APY
export const TIER_NAMES = {
  BRONZE: 'Bronze',
  SILVER: 'Silver',
  GOLD: 'Gold',
  PLATINUM: 'Platinum',
} as const;

export const TIERS = [
  { name: TIER_NAMES.BRONZE, minStake: 100, multiplier: 1.0, color: '#CD7F32', baseApy: 12 },
  { name: TIER_NAMES.SILVER, minStake: 1000, multiplier: 1.25, color: '#C0C0C0', baseApy: 15 },
  { name: TIER_NAMES.GOLD, minStake: 10000, multiplier: 1.5, color: '#FFD700', baseApy: 18 },
  { name: TIER_NAMES.PLATINUM, minStake: 100000, multiplier: 2.0, color: '#E5E4E2', baseApy: 22 },
] as const;

// Block time and scheduling constants
export const BLOCKS_PER_DAY = 144;
export const BLOCKS_PER_YEAR = 52560;
export const AVG_BLOCK_TIME_MINUTES = 10;
export const COOLDOWN_BLOCKS = 144;

// Token decimal precision for display formatting
export const STX_DECIMALS = 6;
export const AGS_DECIMALS = 6;

// Protocol staking limits (in STX)
export const MIN_STX_STAKE_STX = 0.01;
export const MAX_STX_STAKE_STX = 100000;
