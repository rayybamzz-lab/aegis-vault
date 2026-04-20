import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

export const STACKS_PREFIXES = {
  MAINNET: 'SP',
  TESTNET: 'ST',
} as const;

/**
 * Check if a Stacks address is a mainnet address
 */
export function isMainnetAddress(address: string): boolean {
  return address.startsWith(STACKS_PREFIXES.MAINNET);
}

/**
 * Splits a full contract ID into address and name
 */
export function splitContractId(contractId: string): [string, string] {
  const parts = contractId.split('.');
  return [parts[0], parts[1]];
}
