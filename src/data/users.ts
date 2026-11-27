export interface User {
  readonly username: string;
  readonly password: string;
}

const DEFAULT_PASSWORD = process.env.SAUCE_PASSWORD ?? 'secret_sauce';

export const users = {
  standard: { username: 'standard_user', password: DEFAULT_PASSWORD },
  lockedOut: { username: 'locked_out_user', password: DEFAULT_PASSWORD },
  invalid: { username: 'invalid_user', password: 'wrong_password' },
} as const satisfies Record<string, User>;
