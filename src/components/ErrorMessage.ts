import { expect, type Locator, type Page } from '@playwright/test';

/** Login ve checkout formlarında ortak kullanılan hata kutusu. */
export class ErrorMessage {
  private readonly root: Locator;

  constructor(page: Page) {
    this.root = page.getByTestId('error');
  }

  async expectText(message: string): Promise<void> {
    await expect(this.root).toHaveText(message);
  }

  async expectHidden(): Promise<void> {
    await expect(this.root).toBeHidden();
  }
}
