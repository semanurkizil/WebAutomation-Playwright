import { expect, type Page } from '@playwright/test';

/** Tüm sayfaların ortak davranışı: adrese gitme ve doğru sayfada olduğunu doğrulama. */
export abstract class BasePage {
  protected abstract readonly path: string;

  constructor(protected readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto(this.path);
  }

  async expectToBeOpen(): Promise<void> {
    await expect(this.page).toHaveURL(this.path);
  }
}
