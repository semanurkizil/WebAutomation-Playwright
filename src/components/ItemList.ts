import { expect, type Locator, type Page } from '@playwright/test';
import type { ProductName } from '../data/products';
import { parsePrice } from '../utils/price';

/**
 * Ürün listesi: envanter, sepet ve sipariş özeti sayfalarında aynı yapı kullanılıyor.
 * Tek bir component ile üç sayfadaki tekrar engellenir (DRY).
 */
export class ItemList {
  private readonly items: Locator;

  constructor(page: Page) {
    this.items = page.getByTestId('inventory-item');
  }

  private item(name: ProductName): Locator {
    return this.items.filter({
      has: this.items.page().getByTestId('inventory-item-name').getByText(name, { exact: true }),
    });
  }

  async add(name: ProductName): Promise<void> {
    await this.item(name).getByRole('button', { name: 'Add to cart' }).click();
  }

  async addAll(names: readonly ProductName[]): Promise<void> {
    for (const name of names) {
      await this.add(name);
    }
  }

  async remove(name: ProductName): Promise<void> {
    await this.item(name).getByRole('button', { name: 'Remove' }).click();
  }

  /** allTextContents() otomatik beklemez; liste yüklenmeden okunmasını engeller. */
  private async waitForItems(): Promise<void> {
    await this.items.first().waitFor();
  }

  async names(): Promise<string[]> {
    await this.waitForItems();
    return this.items.getByTestId('inventory-item-name').allTextContents();
  }

  async prices(): Promise<number[]> {
    await this.waitForItems();
    const texts = await this.items.getByTestId('inventory-item-price').allTextContents();
    return texts.map(parsePrice);
  }

  async expectCount(count: number): Promise<void> {
    await expect(this.items).toHaveCount(count);
  }

  async expectNames(names: readonly ProductName[]): Promise<void> {
    await expect(this.items.getByTestId('inventory-item-name')).toHaveText([...names]);
  }
}
