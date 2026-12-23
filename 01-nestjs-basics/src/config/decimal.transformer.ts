import type { ValueTransformer } from 'typeorm';

export const decimalToNumber: ValueTransformer = {
  to: (value: number) => value,
  from: (value: string) => Number(value),
};
