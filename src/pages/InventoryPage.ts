import type { Locator, Page } from '@playwright/test';
import { ItemList } from '../components/ItemList';
import { AppPage } from './AppPage';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage extends AppPage {
  protected readonly path = '/inventory.html';
  protected readonly title = 'Products';
  readonly products: ItemList;
  private readonly sortSelect: Locator;

  constructor(page: Page) {
    super(page);
    this.products = new ItemList(page);
    this.sortSelect = page.getByTestId('product-sort-container');
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortSelect.selectOption(option);
  }
}
