import { products, TOTAL_PRODUCT_COUNT } from '../src/data/products';
import { authenticatedTest as test, expect } from '../src/fixtures/test';
import type { InventoryPage, SortOption } from '../src/pages/InventoryPage';

test.describe('Ürün listesi', () => {
  test('tüm ürünler listelenir', async ({ inventoryPage }) => {
    await inventoryPage.expectToBeOpen();
    await inventoryPage.products.expectCount(TOTAL_PRODUCT_COUNT);
  });

  const byName = (a: string, b: string) => a.localeCompare(b);
  const byNumber = (a: number, b: number) => a - b;

  const sortCases: {
    option: SortOption;
    description: string;
    read: (page: InventoryPage) => Promise<(string | number)[]>;
    compare: (a: never, b: never) => number;
  }[] = [
    { option: 'az', description: 'isme göre A-Z', read: (p) => p.products.names(), compare: byName },
    { option: 'za', description: 'isme göre Z-A', read: (p) => p.products.names(), compare: (a: string, b: string) => byName(b, a) },
    { option: 'lohi', description: 'fiyata göre artan', read: (p) => p.products.prices(), compare: byNumber },
    { option: 'hilo', description: 'fiyata göre azalan', read: (p) => p.products.prices(), compare: (a: number, b: number) => byNumber(b, a) },
  ];

  for (const { option, description, read, compare } of sortCases) {
    test(`ürünler sıralanır: ${description}`, async ({ inventoryPage }) => {
      await inventoryPage.sortBy(option);
      const actual = await read(inventoryPage);
      expect(actual).toEqual([...actual].sort(compare as (a: unknown, b: unknown) => number));
    });
  }

  test('sepete ürün eklenip çıkarılınca sayaç güncellenir', async ({ inventoryPage }) => {
    const { header, products: list } = inventoryPage;

    await list.addAll([products.backpack, products.bikeLight]);
    await header.expectCartCount(2);

    await list.remove(products.backpack);
    await header.expectCartCount(1);

    await list.remove(products.bikeLight);
    await header.expectCartCount(0);
  });
});
