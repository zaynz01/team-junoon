import { facts, Status } from '@/content/facts';

type DeepKeyOf<T> = T extends object
  ? {
      [K in keyof T & string]: T[K] extends { value: infer V; status: Status }
        ? K
        : `${K}.${DeepKeyOf<T[K]>}`;
    }[keyof T & string]
  : never;

export function getFact<T = unknown>(path: string): T | null {
  const parts = path.split('.');
  let current: unknown = facts;

  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return null;
    }
  }

  if (
    current &&
    typeof current === 'object' &&
    'status' in current &&
    'value' in current
  ) {
    const factObj = current as { status: Status; value: T };
    if (factObj.status === 'confirmed') {
      return factObj.value;
    }
  }

  return null;
}
