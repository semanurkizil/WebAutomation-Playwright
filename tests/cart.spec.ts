import { products } from '../src/data/products';
import { authenticatedTest as test } from '../src/fixtures/test';

const selected = [products.backpack, products.fleeceJacket] as const;

test.describe('Sepet', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.products.addAll(selected);
    await inventoryPage.header.openCart();
  });

  test('eklenen ürünler sepette görünür', async ({ cartPage }) => {
    await cartPage.expectToBeOpen();
    await cartPage.items.expectNames(selected);
  });

  test('sepetten ürün çıkarılabilir', async ({ cartPage }) => {
    await cartPage.items.remove(products.backpack);

    await cartPage.items.expectNames([products.fleeceJacket]);
    await cartPage.header.expectCartCount(1);
  });

  test('alışverişe devam et ürün listesine döner', async ({ cartPage, inventoryPage }) => {
    await cartPage.continueShopping();

    await inventoryPage.expectToBeOpen();
    await inventoryPage.header.expectCartCount(selected.length);
  });
});
