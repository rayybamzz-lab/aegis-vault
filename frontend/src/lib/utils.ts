import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

/**
 * Check if a Stacks address is a mainnet address
 */
export function isMainnetAddress(address: string): boolean {
  return address.startsWith('SP');
}

export const CONTRACT_ID_SEPARATOR = '.';

/**
 * Splits a full contract ID into address and name
 */
export function splitContractId(contractId: string): [string, string] {
  const parts = contractId.split(CONTRACT_ID_SEPARATOR);
  return [parts[0], parts[1]];
}
