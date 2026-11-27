export interface CustomerInfo {
  readonly firstName: string;
  readonly lastName: string;
  readonly postalCode: string;
}

export const customers = {
  valid: { firstName: 'Ayşe', lastName: 'Yılmaz', postalCode: '34000' },
} as const satisfies Record<string, CustomerInfo>;
