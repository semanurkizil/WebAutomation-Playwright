import type { Locator, Page } from '@playwright/test';
import { ItemList } from '../components/ItemList';
import { AppPage } from './AppPage';

export class CartPage extends AppPage {
  protected readonly path = '/cart.html';
  protected readonly title = 'Your Cart';
  readonly items: ItemList;
  private readonly checkoutButton: Locator;
  private readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    super(page);
    this.items = new ItemList(page);
    this.checkoutButton = page.getByTestId('checkout');
    this.continueShoppingButton = page.getByTestId('continue-shopping');
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }
}
