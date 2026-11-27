import { expect, type Locator, type Page } from '@playwright/test';
import { Header } from '../components/Header';
import { BasePage } from './BasePage';

/** Giriş sonrası sayfalar: hepsinde header ve sayfa başlığı bulunur. */
export abstract class AppPage extends BasePage {
  protected abstract readonly title: string;
  readonly header: Header;
  private readonly titleLabel: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new Header(page);
    this.titleLabel = page.getByTestId('title');
  }

  override async expectToBeOpen(): Promise<void> {
    await super.expectToBeOpen();
    await expect(this.titleLabel).toHaveText(this.title);
  }
}
