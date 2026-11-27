import { expect, type Locator, type Page } from '@playwright/test';
import { AppPage } from './AppPage';

export class CheckoutCompletePage extends AppPage {
  protected readonly path = '/checkout-complete.html';
  protected readonly title = 'Checkout: Complete!';
  private readonly completeHeader: Locator;
  private readonly backHomeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.completeHeader = page.getByTestId('complete-header');
    this.backHomeButton = page.getByTestId('back-to-products');
  }

  async expectMessage(message: string): Promise<void> {
    await expect(this.completeHeader).toHaveText(message);
  }

  async backHome(): Promise<void> {
    await this.backHomeButton.click();
  }
}
