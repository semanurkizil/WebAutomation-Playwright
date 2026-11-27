import { customers, type CustomerInfo } from '../src/data/checkout';
import { messages } from '../src/data/messages';
import { products } from '../src/data/products';
import { authenticatedTest as test, expect } from '../src/fixtures/test';
import { sum } from '../src/utils/price';

const selected = [products.backpack, products.bikeLight, products.onesie] as const;

test.describe('Ödeme', () => {
  test.beforeEach(async ({ inventoryPage, cartPage }) => {
    await inventoryPage.products.addAll(selected);
    await inventoryPage.header.openCart();
    await cartPage.checkout();
  });

  test('sipariş baştan sona tamamlanır', async ({
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
    inventoryPage,
  }) => {
    await checkoutInfoPage.submit(customers.valid);

    await checkoutOverviewPage.expectToBeOpen();
    await checkoutOverviewPage.items.expectNames(selected);
    await checkoutOverviewPage.finish();

    await checkoutCompletePage.expectToBeOpen();
    await checkoutCompletePage.expectMessage(messages.checkout.orderComplete);
    await checkoutCompletePage.header.expectCartCount(0);

    await checkoutCompletePage.backHome();
    await inventoryPage.expectToBeOpen();
  });

  test('sipariş özetindeki tutarlar doğru hesaplanır', async ({ checkoutInfoPage, checkoutOverviewPage }) => {
    await checkoutInfoPage.submit(customers.valid);

    const itemPrices = await checkoutOverviewPage.items.prices();
    const { subtotal, tax, total } = await checkoutOverviewPage.summary();

    expect(subtotal).toBe(sum(itemPrices));
    expect(total).toBe(sum([subtotal, tax]));
  });

  const missingFields: { field: keyof CustomerInfo; error: string }[] = [
    { field: 'firstName', error: messages.checkout.firstNameRequired },
    { field: 'lastName', error: messages.checkout.lastNameRequired },
    { field: 'postalCode', error: messages.checkout.postalCodeRequired },
  ];

  for (const { field, error } of missingFields) {
    test(`zorunlu alan boş bırakılırsa hata verir: ${field}`, async ({ checkoutInfoPage }) => {
      await checkoutInfoPage.submit({ ...customers.valid, [field]: '' });

      await checkoutInfoPage.error.expectText(error);
      await checkoutInfoPage.expectToBeOpen();
    });
  }
});
