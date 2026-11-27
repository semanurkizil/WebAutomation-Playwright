import { messages } from '../src/data/messages';
import { users, type User } from '../src/data/users';
import { test } from '../src/fixtures/test';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('geçerli kullanıcı ile giriş yapılabilir', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard);
    await inventoryPage.expectToBeOpen();
  });

  const invalidLogins: { name: string; user: User; error: string }[] = [
    { name: 'kilitli kullanıcı', user: users.lockedOut, error: messages.login.lockedOut },
    { name: 'hatalı bilgiler', user: users.invalid, error: messages.login.invalidCredentials },
    { name: 'boş kullanıcı adı', user: { ...users.standard, username: '' }, error: messages.login.usernameRequired },
    { name: 'boş şifre', user: { ...users.standard, password: '' }, error: messages.login.passwordRequired },
  ];

  for (const { name, user, error } of invalidLogins) {
    test(`hata mesajı gösterilir: ${name}`, async ({ loginPage }) => {
      await loginPage.login(user);
      await loginPage.error.expectText(error);
      await loginPage.expectToBeOpen();
    });
  }

  test('çıkış yapınca login sayfasına dönülür', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard);
    await inventoryPage.header.logout();
    await loginPage.expectToBeOpen();
  });
});
