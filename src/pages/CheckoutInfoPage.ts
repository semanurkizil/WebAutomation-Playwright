import type { Locator, Page } from '@playwright/test';
import { ErrorMessage } from '../components/ErrorMessage';
import type { CustomerInfo } from '../data/checkout';
import { AppPage } from './AppPage';

export class CheckoutInfoPage extends AppPage {
  protected readonly path = '/checkout-step-one.html';
  protected readonly title = 'Checkout: Your Information';
  readonly error: ErrorMessage;
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.error = new ErrorMessage(page);
  }

  async submit(info: CustomerInfo): Promise<void> {
    await this.firstNameInput.fill(info.firstName);
    await this.lastNameInput.fill(info.lastName);
    await this.postalCodeInput.fill(info.postalCode);
    await this.continueButton.click();
  }
}
