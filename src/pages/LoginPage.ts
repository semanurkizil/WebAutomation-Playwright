import type { Locator, Page } from '@playwright/test';
import { ErrorMessage } from '../components/ErrorMessage';
import type { User } from '../data/users';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  protected readonly path = '/';
  readonly error: ErrorMessage;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByTestId('username');
    this.passwordInput = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.error = new ErrorMessage(page);
  }

  async login(user: User): Promise<void> {
    await this.usernameInput.fill(user.username);
    await this.passwordInput.fill(user.password);
    await this.loginButton.click();
  }

  async loginAs(user: User): Promise<void> {
    await this.open();
    await this.login(user);
  }
}
