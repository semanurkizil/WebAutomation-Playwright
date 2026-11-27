import type { Locator, Page } from '@playwright/test';
import { ItemList } from '../components/ItemList';
import { parsePrice } from '../utils/price';
import { AppPage } from './AppPage';

export interface OrderSummary {
  subtotal: number;
  tax: number;
  total: number;
}

export class CheckoutOverviewPage extends AppPage {
  protected readonly path = '/checkout-step-two.html';
  protected readonly title = 'Checkout: Overview';
  readonly items: ItemList;
  private readonly subtotalLabel: Locator;
  private readonly taxLabel: Locator;
  private readonly totalLabel: Locator;
  private readonly finishButton: Locator;

  constructor(page: Page) {
    super(page);
    this.items = new ItemList(page);
    this.subtotalLabel = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');
    this.finishButton = page.getByTestId('finish');
  }

  async summary(): Promise<OrderSummary> {
    const [subtotal, tax, total] = await Promise.all(
      [this.subtotalLabel, this.taxLabel, this.totalLabel].map(async (label) =>
        parsePrice(await label.innerText()),
      ),
    );
    return { subtotal, tax, total };
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
